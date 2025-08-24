import React, { useEffect, useState } from 'react';
import Timer from './CaptainTimer';
import CaptainTimer from './CaptainTimer';

const RidePopUp = (props) => {
  const { ride } = props;
  const [countdownTime, setCountdownTime] = useState('');
  const [showCaptainTimer, setShowCaptainTimer] = useState(false);


  // Speak "New ride available"
  useEffect(() => {
    if (!ride) return;

    // Speak the message
    const utterance = new SpeechSynthesisUtterance('New ride available');
    speechSynthesis.speak(utterance);
  }, [ride]);


  // Countdown Timer
  useEffect(() => {
    if (!ride?.scheduledTime) return;

    const interval = setInterval(() => {
      const now = new Date();
      const target = new Date(ride.scheduledTime);
      const diff = Math.max(0, target - now);

      const days = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
      const hrs = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
      const mins = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
      const secs = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');

      setCountdownTime(`${days}:${hrs}:${mins}:${secs}`);

      if (diff <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [ride]);

  if (!ride) return null;

  const formattedDateTime = ride?.scheduledTime
    ? new Date(ride.scheduledTime).toLocaleString()
    : 'Not scheduled';

  const fullName =
    ride?.userId?.fullname?.firstname && ride?.userId?.fullname?.lastname
      ? `${ride.userId.fullname.firstname} ${ride.userId.fullname.lastname}`
      : 'Unknown';

  return (
    <div>
      <header className="fixed top-0 left-0 w-full bg-black text-white py-2 px-4 z-50 flex justify-between items-center">
        <img
          className="w-10"
          src="https://www.kapb.com.my/wp-content/uploads/2020/10/quick_ride_logo.png"
          alt="logo"
        />
        {ride?.scheduledTime && (
          <span className="text-lg font-semibold">Countdown: {countdownTime}</span>
        )}
      </header>

      <h5
        className="p-1 text-center w-[93%] absolute top-0"
        onClick={() => props.setRidePopupPanel(false)}
      >
        <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
      </h5>
      <h2 className="text-2xl font-semibold mb-5">New Ride Available</h2>

      <div className="flex items-center justify-between p-3 bg-yellow-400 rounded-lg mt-3">
        <div className="flex items-center gap-3">
          <img
            className="h-10 w-12 rounded-full object-cover"
            src="https://tse1.mm.bing.net/th?id=OIP.FdWWlyFIVeHsjxImA_tDgwAAAA&pid=Api&P=0&h=180"
            alt=""
          />
          <h2 className="text-lg font-medium">{fullName}</h2>
        </div>
        <h5 className="text-lg font-semibold">2.2Km</h5>
      </div>

    

      <div className="flex gap-2 justify-between flex-col items-center">
        <div className="w-full mt-5">
          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-map-pin-user-fill"></i>
            <div>
              <h3 className="text-lg font-medium">Pickup</h3>
              <p className="text-sm text-gray-600">{ride?.pickup}</p>
            </div>
          </div>

          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-map-pin-2-fill"></i>
            <div>
              <h3 className="text-lg font-medium">Destination</h3>
              <p className="text-sm text-gray-600">{ride?.destination}</p>
            </div>
          </div>

          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-currency-line"></i>
            <div>
              <h3 className="text-lg font-medium">{ride?.fare}</h3>
              <p className="text-sm text-gray-600">Cash Payment</p>
            </div>
          </div>

          <div className="flex items-center gap-x-3 p-3 border-b-2">
            <i className="text-lg ri-time-line"></i>
            <div>
              <h3 className="text-lg font-medium">Scheduled Time</h3>
              <p className="text-sm text-gray-600">{formattedDateTime}</p>
            </div>
             {/* {ride?.scheduledTime && <CaptainTimer scheduledTime={ride.scheduledTime} />} */}
          </div>

          <div className="flex mt-5 w-full items-center justify-between gap-2">
           <button
  onClick={() => {
    setShowCaptainTimer(true); // Show the timer first
  }}
  className="bg-green-600 w-full text-white font-semibold p-2 px-10 rounded-lg"
>
  Accept
</button>


            <button
              onClick={() => props.setRidePopupPanel(false)}
              className="mt-2 w-full bg-gray-300 text-gray-700 font-semibold p-2 px-10 rounded-lg"
            >
              Ignore
            </button>
          </div>
        {showCaptainTimer && (
  <CaptainTimer
    scheduledTime={ride?.scheduledTime}
    onTimerEnd={() => {
      props.setConfirmRidePopupPanel(true);  // show OTP panel
      props.confirmRide();                   // confirm ride
    }}
  />
)}

        </div>
      </div>
    </div>
  );
};

export default RidePopUp;
