const axios = require("axios");
const captainModel = require('../models/captain.model')

module.exports.getAddressCoordinate = async (address) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

    const response = await axios.get(url)

    if (response.data.status === "OK") {
      const location = response.data.results[0].geometry.location;
      return {
        lat: location.lat,
        lng: location.lng,
      };
    } else {
      throw new Error(`Geocoding error: ${response.data.status}`);
    }
  } catch (error) {
    console.error("Error fetching coordinates:", error.message);
    throw error;
  }
};

module.exports.getDistanceTime = async (origin, destination) => {
  if (!origin || !destination) {
    throw new Error("Origin and destination are required");
  }

  const apiKey = process.env.GOOGLE_MAPS_API;

    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data.status === "OK") {
      if (response.data.rows[0].elements[0].status === "ZERO_RESULTS") {
        throw new Error("No routes found");
      }
      return response.data.rows[0].elements[0];
    } else {
      throw new Error("Unable to fetch distance and time");
    }
  } catch (err) {
    console.error(err);
    throw err;
  }
};

module.exports.getAutoCompleteSuggestions = async (input) => {
  if(!input) {
      throw new Error('querry are required');
  }
  const apiKey = process.env.GOOGLE_MAPS_API;
  const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${apiKey}`;
  try {
      const response = await axios.get(url);
      if(response.data.status === 'OK') {
          return response.data.predictions.map(prediction => prediction.description).filter(value => value);
      } else {
          throw new Error('Unable to fetch distance and time');
      }
  } catch (err) {
      console.error(err);
      throw err;
  }
}

module.exports.getCaptainInTheRadius = async (lat, lng, radius = 5) => {
  if (isNaN(lat) || isNaN(lng)) {
    throw new Error(`Invalid coordinates: lat=${lat}, lng=${lng}`);
  }

  // radius in radians (MongoDB expects radius in radians for $centerSphere)
  const radiusInRadians = radius / 6371; // 6371 = Earth radius in km

  const captains = await captainModel.find({
    location: {
      $geoWithin: {
        $centerSphere: [ [lng, lat], radius/6371 ]  // [longitude, latitude]
      }
    }
  });

  return captains;
};

