import React from "react";

const ConfirmRide = (props) => {
  // Function to speak a message
  const speakNotification = (message) => {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  };

  return (
    <div>
      <h5
        className="p-1 text-center w-[93%] absolute top-0"
        onClick={() => {
        props.setConfirmRidePanel(false);
        }}
      >
      
        <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
      </h5>
      <h2 className="text-2xl font-semibold mb-5">Confirm your Ride</h2>
      <div className="flex gap-2 justify-between flex-col items-center">
        <img
          className="h-20"
          src="https://tse1.mm.bing.net/th?id=OIP.FdWWlyFIVeHsjxImA_tDgwAAAA&pid=Api&P=0&h=180"
          alt="car.png"
        />


    <div className="w-full mt-5">
      {/* Address Section */}
      <div className="flex items-center gap-x-3 p-3 border-b-2">
        <i className="text-lg ri-map-pin-user-fill"></i>
        <div>
          <h3 className="text-lg font-medium">562/11-A</h3>
          <p className="text-sm text-gray-600">{props.pickup}</p>
        </div>
      </div>

      {/* Destination Section */}
      <div className="flex items-center gap-x-3 p-3 border-b-2">
        <i className="text-lg ri-map-pin-2-fill"></i>
        <div>
          <h3 className="text-lg font-medium">562/11-A</h3>
          <p className="text-sm text-gray-600">{props.destination}</p>
        </div>
      </div>

      {/* Payment Section */}
      <div className="flex items-center gap-x-3 p-3 border-b-2">
        <i className="text-lg ri-currency-line"></i>
        <div>
          <h3 className="text-lg font-medium">₹{props.fare[props.vehicleType]}</h3>
          <p className="text-sm text-gray-600">Cash Payment</p>
        </div>
      </div>

      {/* Confirm Button */}
      <button onClick={() => {
         // Speak the confirmation message
         speakNotification("Looking for a drive nearby...");
              
        props.setVehicleFound(true)
        props.setConfirmRidePanel(false)
        props.createRide()
      }} className="w-full bg-green-600 text-white font-semibold p-3 mt-3 rounded-lg">
        Confirm
      </button>
    </div>
    </div>
    </div>
  );
};

export default ConfirmRide;
