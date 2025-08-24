import React, { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const UserTimer = ({ scheduledTime, onTimerEnd }) => {
  const targetTime = new Date(scheduledTime);
  const now = new Date();
  const initialTotalTime = Math.max(0, Math.floor((targetTime - now) / 1000)); // in seconds

  const [remainingTime, setRemainingTime] = useState(initialTotalTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onTimerEnd) onTimerEnd(); // 🔥 Call the parent's callback
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onTimerEnd]);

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br bg-[#0d0c2b] px-4">
      <div className="bg-[#1e1d3e] rounded-2xl shadow-lg w-80 p-4 text-white relative">
        <div className="flex justify-between mb-6 px-1">
          <span></span>
          <p className="text-lg font-semibold">Ride Countdown</p>
          <span></span>
        </div>

        <div className="w-56 h-56 mx-auto my-6 relative">
          <CircularProgressbar
            value={percentage}
            text={formatTime(remainingTime)}
            styles={buildStyles({
              pathColor: "#ff4f9f",
              trailColor: "#4b0072",
              textColor: "#ffffff",
              textSize: "15px",
              strokeLinecap: "round",
            })}
          />
        </div>

        <div className="text-center mt-4">
          <p className="text-lg font-semibold">Waiting for your ride to start!</p>
          <p className="text-sm text-gray-400">
            Please be ready, your driver is on the way.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserTimer;
