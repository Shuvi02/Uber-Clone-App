import React, { useState, useRef } from "react";
import "react-datepicker/dist/react-datepicker.css";

const ScheduleModal = ({ onClose, onSetTime }) => {
  const intervalRef = useRef(null); // Declare useRef inside the component

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const speakNotification = (message) => {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  };

  const handleSetTime = () => {
    if (!time) {
      alert("Please select the time.");
      return;
    }

    const combinedDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    const timeDiff = combinedDateTime - now;

    if (timeDiff <= 0) {
      alert("Please select a future date and time.");
      return;
    }

    const totalSeconds = Math.floor(timeDiff / 1000);
    const days = Math.floor(totalSeconds / (24 * 3600));
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const message = `Ride scheduled for ${days} day${days !== 1 ? "s" : ""}, ${hours} hour${hours !== 1 ? "s" : ""}, ${minutes} minute${minutes !== 1 ? "s" : ""}, and ${seconds} second${seconds !== 1 ? "s" : ""} from now.`;

    speakNotification(message); // 🔊 Voice Notification
    const combined = `${date}T${time}`; // Ensure the correct format here for backend
    onSetTime(combined); // Pass to parent

    // Set reminder for 10 minutes before the scheduled time
    const reminderTime = timeDiff - 10 * 60 * 1000; // 10 minutes before the scheduled time
    if (reminderTime > 0) {
      setTimeout(() => {
        speakNotification("Reminder: Your ride is in 10 minutes!");
      }, reminderTime);
    }
  };

  const minDate = new Date().toISOString().split("T")[0];
  const maxDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-80">
        <h2 className="text-xl font-bold mb-4">Schedule a Ride</h2>

        <label className="block mb-2">Select Date</label>
        <input
          type="date"
          className="w-full border p-2 mb-4"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={minDate}
          max={maxDate}
        />

        <label className="block mb-2">Select Time</label>
        <input
          type="time"
          className="w-full border p-2 mb-4"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <div className="flex justify-between">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={handleSetTime}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Set Time
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;
