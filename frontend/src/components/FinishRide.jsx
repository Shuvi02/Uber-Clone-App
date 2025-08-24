import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FinishRide = (props) => {
  const [countdownTime, setCountdownTime] = useState('');
  const navigate = useNavigate();

  // Countdown Timer
  useEffect(() => {
    if (!props.ride?.scheduledTime) return;

    const interval = setInterval(() => {
      const now = new Date();
      const target = new Date(props.ride.scheduledTime);
      const diff = Math.max(0, target - now);

      const days = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
      const hrs = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
      const mins = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
      const secs = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');

      setCountdownTime(`${days}:${hrs}:${mins}:${secs}`);

      if (diff <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [props.ride]);

  const formattedDateTime = props.ride?.scheduledTime
    ? new Date(props.ride.scheduledTime).toLocaleString()
    : 'Not scheduled';

  async function endRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/end-ride`,
      {
        rideId: props.ride._id,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );

    if (response.status === 200) {
      // navigate("/captain-timer", {state: {ride: props.ride}});
      navigate("/captain-home");
    }
  }

  return (
    <div>
      <header className="fixed top-0 left-0 w-full bg-black text-white py-2 px-4 z-50 flex justify-between items-center">
        <img
          className="w-10"
          src="https://www.kapb.com.my/wp-content/uploads/2020/10/quick_ride_logo.png"
          alt="logo"
        />
        {props.ride?.scheduledTime && (
          <span className="text-lg font-semibold">Countdown: {countdownTime}</span>
        )}
      </header>

      <h5
        className="p-1 text-center w-[93%] absolute top-0"
        onClick={() => props.setFinishRidePanel(false)}
      >
        <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
      </h5>
      <h2 className="text-2xl font-semibold mb-5">Finish this Ride</h2>

      <div className="flex items-center justify-between p-3 border-2 border-yellow-400 rounded-lg mt-3">
        <div className="flex items-center gap-3">
          <img
            className="h-10 w-12 rounded-full object-cover"
            src="https://tse1.mm.bing.net/th?id=OIP.FdWWlyFIVeHsjxImA_tDgwAAAA&pid=Api&P=0&h=180"
            alt=""
          />
          <h2 className="text-lg font-medium ">
            {props.ride?.userId.fullname.firstname}
          </h2>
        </div>
        <h5 className="text-lg font-semibold">2.2Km</h5>
      </div>

      <div className="flex gap-2 justify-between flex-col items-center">
        <div className="w-full mt-5">
          {/* Address Section */}
          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-map-pin-user-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A</h3>
              <p className="text-sm text-gray-600">{props.ride?.pickup}</p>
            </div>
          </div>

          {/* Destination Section */}
          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-map-pin-2-fill"></i>
            <div>
              <h3 className="text-lg font-medium">562/11-A</h3>
              <p className="text-sm text-gray-600">{props.ride?.destination}</p>
            </div>
          </div>

          {/* Payment Section */}
          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-currency-line"></i>
            <div>
              <h3 className="text-lg font-medium">₹{props.ride?.fare} </h3>
              <p className="text-sm text-gray-600">Cash Payment</p>
            </div>
          </div>

          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-time-line"></i>
            <div>
              <h3 className="text-lg font-medium">Scheduled Time</h3>
              <p className="text-sm text-gray-600">{formattedDateTime}</p>
            </div>
          </div>

          {/* Confirm Button */}
          <div className="mt-6 w-full">
            <button
              onClick={endRide}
              className="w-full mt-5 text-lg flex justify-center bg-green-600 text-white font-semibold p-2 rounded-lg"
            >
              Finish Ride
            </button>
            <p className="mt-6 text-xs ">
              Click on Finish Ride button if you have completed the payment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinishRide;
