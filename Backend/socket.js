const { Server } = require("socket.io");
const userModel = require("./models/user.model")
const captainModel = require("./models/captain.model")

let io;

const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*", // Update this with your frontend's URL for better security
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log(`New client connected: ${socket.id}`);

    socket.on('join', async(data) => {
        const {userId, userType} = data;
        console.log(`User ${userId} joined as ${userType}`)

        if(userType === 'user') {
            await userModel.findByIdAndUpdate(userId, {
                socketId: socket.id
            })
        } else if (userType === 'captain') {
            await captainModel.findByIdAndUpdate(userId, {socketId: socket.id})
        }
    })

    socket.on('update-location-captain', async(data) => {
      const {userId, location} = data;
      
      if(!location || !location.lat || !location.lng){
        return socket.emit(`error`, {message: 'Invalid location'})
      }
        await captainModel.findByIdAndUpdate(userId, {
          location: {
            lat: location.lat,
            lng: location.lng
          }
        })
    })

    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};

// const sendMessageToSocketId = (socketId, messageObject) => {

//  // console.log(messageObject);
  
//       if (io) {
//           io.to(socketId).emit(messageObject.event, messageObject.data);
//       } else {
//           console.log('Socket.io not initialized.');
//       }
//   }

const sendMessageToSocketId = (socketId, messageObject) => {
  if (!messageObject || typeof messageObject !== 'object') {
      console.warn(`⚠️ sendMessageToSocketId received invalid messageObject:`, messageObject);
      return;
  }

  const { event, data } = messageObject;

  if (!event) {
      console.warn(`⚠️ sendMessageToSocketId missing 'event' in messageObject`);
      return;
  }

  if (io) {
      console.log(`📤 Emitting '${event}' to socket ${socketId}`);
      io.to(socketId).emit(event, data);
  } else {
      console.log('❌ Socket.io not initialized.');
  }
};

  
  module.exports = { initializeSocket, sendMessageToSocketId };