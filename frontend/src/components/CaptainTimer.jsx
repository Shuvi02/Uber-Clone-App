import React, { useEffect, useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const CaptainTimer = ({ scheduledTime, onTimerEnd }) => {
  const targetTime = new Date(scheduledTime);
  const now = new Date();
  const initialTotalTime = Math.max(0, Math.floor((targetTime - now) / 1000));

  const [remainingTime, setRemainingTime] = useState(initialTotalTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onTimerEnd) onTimerEnd(); // Trigger parent callback
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds) => {
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    return (
      `${String(days).padStart(2, "0")}:` +
      `${String(hours).padStart(2, "0")}:` +
      `${String(minutes).padStart(2, "0")}:` +
      `${String(seconds).padStart(2, "0")}`
    );
  };

  const percentage = (remainingTime / initialTotalTime) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br bg-[#2c2a3a] px-4">
      <div className="bg-[#1e1d3e] rounded-2xl shadow-lg w-80 p-6 text-white relative">
        <div className="flex justify-between mb-6 px-1">
          <span></span>
          <p className="text-lg font-semibold">Ride Countdown</p>
          <span></span>
        </div>

        <div className="w-60 h-60 mx-auto my-6 relative">
          <CircularProgressbar
            value={percentage}
            text={formatTime(remainingTime)}
            styles={buildStyles({
              pathColor: "#ff4f9f",
              trailColor: "#4b0072",
              textColor: "#ffffff",
              textSize: "15px",
              strokeLinecap: "round"
            })}
          />
        </div>

        <div className="text-center mt-4">
          <p className="text-lg font-semibold">Time remaining until your ride starts</p>
          <p className="text-sm text-gray-300">
            Please head to the user's location. Be ready for the ride.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CaptainTimer;
