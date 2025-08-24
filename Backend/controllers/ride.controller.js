//check done

const rideService = require('../services/ride.service');
const mapService = require('../services/map.service');
const {validationResult} = require('express-validator');
const {sendMessageToSocketId} = require('../socket');
const rideModel = require('../models/ride.model')



module.exports.createRide = async (req, res) => {
  if (!req.user || !req.user._id) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  {/*     const { userId, pickup, destination, vehicleType } = req.body;
 */}
  const { pickup, destination, vehicleType, scheduledTime } = req.body;
  const userId = req.user._id;

  try {
    const ride = await rideService.createRide({
      userId,
      pickup,
      destination,
      vehicleType,
      scheduledTime: new Date(scheduledTime),
    });
    //res.status(201).json(ride);

    // Get pickup coordinates
    const pickupCoordinates = await mapService.getAddressCoordinate(pickup);
   // console.log("pickupCoordinates:", pickupCoordinates);

    // Validate coordinates before using
    if (
      !pickupCoordinates ||
      isNaN(pickupCoordinates.lat) ||
      isNaN(pickupCoordinates.lng)
    ) {
      return res.status(500).json({ message: "Invalid pickup coordinates" });
    }

    // Get captains in radius using pickupCoordinates
    const captainsInRadius = await mapService.getCaptainInTheRadius(
      pickupCoordinates.lat,
      pickupCoordinates.lng,
    10000 //give here 2km
    );

    ride.otp = ""

    const rideWithUser = await rideModel.findOne({ _id: ride._id}).populate('userId')
    captainsInRadius.map(captain => {
      sendMessageToSocketId(captain.socketId, {
        event: 'new-ride',
        data: rideWithUser,
      })
    })
    //console.log(captainsInRadius)

    // Send everything in one final response
    return res.status(200).json({
      ride,
      pickupCoordinates,
      captainsInRadius,
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
  

module.exports.getFare = async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }
    const {pickup, destination} = req.query;
    try{
        const fare = await rideService.getFare(pickup, destination);
        return res.status(200).json(fare);
    } catch(err) {
        return res.status(500).json({message: err.message});
    }
}



module.exports.confirmRide = async (req, res) => {
  // Validate input fields
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { rideId } = req.body;

  try {
    // Service to handle the actual confirmation logic
    const ride = await rideService.confirmRide({
      rideId,
      captain: req.captain, // Make sure `req.captain` is set by auth middleware
    });

    
    if (!ride) {
      return res.status(404).json({ message: "Ride not found or could not be confirmed" });
    }

    if (!ride.userId || !ride.userId.socketId) {
      return res.status(404).json({ message: "User socketId not found for ride confirmation" });
    }

    // Emit confirmation event via socket
    sendMessageToSocketId(ride.userId.socketId, {
      event: "ride-confirmed",
      data: ride,
    });

    return res.status(200).json({ message: "Ride confirmed", ride });
  } catch (err) {
    console.error("Ride confirmation failed:", err);
    return res.status(500).json({ message: err.message || "Internal Server Error" });
  }
};





module.exports.startRide = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
  }

  const { rideId, otp } = req.query;

  try {
      const ride = await rideService.startRide({ rideId, otp, captain: req.captain });

      // 📦 Log full ride object safely
      console.log("🛺 Ride Data:", JSON.stringify(ride, null, 2));

      // 🔍 Deep dive into userId
      console.log("🧑‍🦱 ride.userId:", ride.userId);
      console.log("🧑‍💻 ride.userId._id:", ride.userId?._id);
      console.log("📡 ride.userId.socketId:", ride.userId?.socketId);

      // ✅ Safe guard before socket send
      if (ride.userId?.socketId) {
          sendMessageToSocketId(ride.userId.socketId, {
              event: 'ride-started',
              data: ride
          });
      } else {
          console.warn("⚠️ Cannot send socket message: socketId is undefined.");
      }

      return res.status(200).json(ride);
  } catch (err) {
      console.error("❌ Error in startRide controller:", err);
      return res.status(500).json({ message: err.message });
  }
}

//finsihride
module.exports.endRide = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { rideId } = req.body;

    try {
        const ride = await rideService.endRide({ rideId, captain: req.captain });

        sendMessageToSocketId(ride.userId.socketId, {
            event: 'ride-ended',
            data: ride
        })



        return res.status(200).json(ride);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    } 
}
  