//Check done

const captainModel = require("../models/captain.model");
const captainService = require("../services/captain.service");
const { validationResult } = require("express-validator");
const blacklistTokenModel = require("../models/blacklistToken.model");

module.exports.registerCaptain = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { fullname, email, password, vehicle } = req.body;

  const isCaptainAlreadyExist = await captainModel.findOne({ email });
  if (isCaptainAlreadyExist) {
    return res.status(400).json({ errors: "Captain already exist" });
  }

  const hashedPassword = await captainModel.hashPassword(password);

  const captain = await captainService.createCaptain({
    firstname: fullname.firstname,
    lastname: fullname.lastname,
    email,
    password: hashedPassword,
    color: vehicle.color,
    plate: vehicle.plate,
    capacity: vehicle.capacity,
    vehicleType: vehicle.vehicleType,
  });

  const token = captain.generateAuthToken();

  res.status(201).json({ token, captain });
};

module.exports.loginCaptain = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  const captain = await captainModel.findOne({ email }).select("+password");

  if (!captain) {
    return res.status(401).json({ errors: "Invalid Credentals" });
  }

  const isMatch = await captain.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ errors: "Invalid Credentals" });
  }

  const token = captain.generateAuthToken();
  res.cookie("token", token);

  res.status(200).json({ token, captain });
};

module.exports.getCaptainProfile = async (req, res, next) => {
  res.status(200).json({ captain: req.captain });
};

module.exports.logoutCaptain = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  await blacklistTokenModel.create({ token });

  res.clearCookie("token");

  res.status(200).json({ message: "Logout successfully" });
};

// ///{/*mere pss files h captain.controller.js
// maps.controller.js
// ride.controller.js
// user.controller.js
// db.js
// auth.middleware.js
// balcklistToken.model.js
// captain.model.js
// ride.model.js
// user.model.js
// captain.routes.js
// maps.routes.js
// ride.routes.js
// user.routes.js
// captain.service.js
// map.service.js
// ride.service.js
// user.service.js
// server.js
// socket.js
// in fontend
// captaindetails.jsx
// confirmride.jsx
// confirmridepopup.jsxfinishride.jsx
// locationsearchpanel.jsx
// lookingpopup.jsx
// ridepopup.jsx
// vehiclepanel.jsx
// waitingfordriver.jsx
// captaincontext.jsx
// socketcontext.jsx
// usercontext.jsx
// captainhome.jsx
// captainlogin.jsx
// cptainlogout.jsx
// captainprotectwrapper.jsx
// captainriding.jsx
// captainsignup.jsx
// home.jsx
// riding.jsx
// start.jsx
// userlogin.jsx
// userlogout.jsx
// userprotectwrapper.jsx
// usersignup/jsx */}