

import React, { useContext, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import axios from "axios";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitingForDriver from "../components/WaitingForDriver";
import { SocketContext } from "../context/SocketContext";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from 'react-router-dom';
import LiveTracking from '../components/LiveTracking';
import ScheduleModal from "./ScheculeModal";
import UserTimer from "../components/UserTimer";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef(null);
  const vehiclePanelRef = useRef(null);
  const confirmRidePanelRef = useRef(null);
  const vehicleFoundRef = useRef(null);
  const waitingForDriverRef = useRef(null);
  const panelCloseRef = useRef(null);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmRidePanel, setConfirmRidePanel] = useState(false);
  const [vehicleFound, setVehicleFound] = useState(false);
  const [waitingForDriver, setWaitingForDriver] = useState(false);
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [activeField, setActiveField] = useState(null);
  const [fare, setFare] = useState({});
  const [vehicleType, setVehicleType] = useState(null)
  const [ ride, setRide ] = useState(null)
  const navigate = useNavigate()
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [isSpeechActive, setIsSpeechActive] = useState(false);
  const [scheduledTime, setScheduledTime] = useState("");
  const [showUserTimer, setShowUserTimer] = useState(false);



  const intervalRef = useRef(null); // Store the countdown interval

  const {socket} = useContext(SocketContext)
  const {user} = useContext(UserDataContext)

  // Use Web Speech API for speech recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';


  useEffect(()=> {
    socket.emit("join", {userType: "user", userId: user?._id})
  }, [user])

//   socket.on('ride-confirmed', ride => {


//     setVehicleFound(false)
//     setWaitingForDriver(true)
//     setRide(ride)

// })
socket.on('ride-confirmed', ride => {
  setVehicleFound(false);         // Hide "searching" animation
  setRide(ride);                  // Store ride details
  setShowUserTimer(true);         // Show countdown timer
  setWaitingForDriver(false);     // Hide "waiting for driver" initially
});


socket.on('ride-started', ride => {
        setWaitingForDriver(false)
        navigate('/riding', { state: { ride } }) 
      
    })

    const startSpeechRecognition = (field) => {
      if (!('webkitSpeechRecognition' in window)) {
        alert('Speech Recognition API not supported in this browser.');
        return;
      }
    
      const recognition = new window.webkitSpeechRecognition(); // For Chrome/Safari
    
      recognition.lang = 'en-US';
      recognition.interimResults = true; // Show interim results to get feedback as user speaks
      recognition.maxAlternatives = 1; // Return the best result
    
      recognition.onstart = () => {
        console.log('Speech recognition started');
      };
    
      recognition.onresult = async (event) => {
        // Get the transcript from speech recognition
        const transcript = event.results[event.results.length - 1][0].transcript;
        
        if (field === 'pickup') {
          setPickup(transcript);
          // Trigger pickup suggestions after speech recognition
          await handlePickupChange({ target: { value: transcript } });
        } else if (field === 'destination') {
          setDestination(transcript);
          // Trigger destination suggestions after speech recognition
          await handleDestinationChange({ target: { value: transcript } });
        }
      };
    
      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
          alert('No speech detected. Please speak clearly.');
        } else if (event.error === 'audio-capture') {
          alert('Microphone not available or permission denied.');
        }
      };
    
      recognition.onend = () => {
        console.log('Speech recognition ended');
      };
    
      recognition.start();
    };
    
    // Handle suggestions for Pickup location
    const handlePickupChange = async (e) => {
      setPickup(e.target.value);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
          {
            params: { input: e.target.value },
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );
        setPickupSuggestions(response.data);
      } catch (error) {
        console.error('Error fetching pickup suggestions:', error);
      }
    };
    
    // Handle suggestions for Destination location
    const handleDestinationChange = async (e) => {
      setDestination(e.target.value);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
          {
            params: { input: e.target.value },
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );
        setDestinationSuggestions(response.data);
      } catch (error) {
        console.error('Error fetching destination suggestions:', error);
      }
    };
    
    

  const submitHandler = (e) => {
    e.preventDefault();
  };

  useGSAP(function () {
    if (panelOpen) {
        gsap.to(panelRef.current, {
            height: '70%',
            padding: 24
            // opacity:1
        })
        gsap.to(panelCloseRef.current, {
            opacity: 1
        })
    } else {
        gsap.to(panelRef.current, {
            height: '0%',
            padding: 0
            // opacity:0
        })
        gsap.to(panelCloseRef.current, {
            opacity: 0
        })
    }
}, [ panelOpen ])


useGSAP(function () {
    if (vehiclePanel) {
        gsap.to(vehiclePanelRef.current, {
            transform: 'translateY(0)'
        })
    } else {
        gsap.to(vehiclePanelRef.current, {
            transform: 'translateY(100%)'
        })
    }
}, [ vehiclePanel ])

useGSAP(function () {
    if (confirmRidePanel) {
        gsap.to(confirmRidePanelRef.current, {
            transform: 'translateY(0)'
        })
    } else {
        gsap.to(confirmRidePanelRef.current, {
            transform: 'translateY(100%)'
        })
    }
}, [ confirmRidePanel ])

useGSAP(function () {
    if (vehicleFound) {
        gsap.to(vehicleFoundRef.current, {
            transform: 'translateY(0)'
        })
    } else {
        gsap.to(vehicleFoundRef.current, {
            transform: 'translateY(100%)'
        })
    }
}, [ vehicleFound ])

useGSAP(function () {
    if (waitingForDriver) {
        gsap.to(waitingForDriverRef.current, {
            transform: 'translateY(0)'
        })
    } else {
        gsap.to(waitingForDriverRef.current, {
            transform: 'translateY(100%)'
        })
    }
}, [ waitingForDriver ])

  async function findTrip() {
    setVehiclePanel(true);
    setPanelOpen(false);

    const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/get-fare`, {
      params: {pickup: pickup, destination },
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    setFare(response.data);    
    //console.log(response.data);
  }

 async function createRide(){
  try{
    const response= await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/create`, {
      pickup,
      destination,
      vehicleType,
      scheduledTime: scheduledTime,
      
     //user: localStorage.getItem("userId")
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
      
  })
  console.log("Ride created:", response.data)}
  catch(err) {
    console.error("Error creating ride:", err.response?.data || err.message);
  }
  }

  
  const startCountdown = (scheduledTime) => {
    const scheduledDate = new Date(scheduledTime);

    if (intervalRef.current) clearInterval(intervalRef.current); // clear any previous interval

    intervalRef.current = setInterval(() => {
      const currentTime = new Date().getTime();
      const timeLeft = scheduledDate.getTime() - currentTime;

      if (timeLeft <= 0) {
        clearInterval(intervalRef.current);
        setCountdown("0d 0h 0m 0s");
        setIsCountdownActive(false);
      } else {
        const totalSeconds = Math.floor(timeLeft / 1000);
        const days = Math.floor(totalSeconds / (3600 * 24));
        const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const formattedTime = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        setCountdown(formattedTime);
      }
    }, 1000);

    setIsCountdownActive(true);
  };

  const handleSetTime = (time) => {
    setScheduledTime(time);
    startCountdown(time); // Start countdown once the scheduled time is set
  };

  return (
    <div className="">
    
    
<header className="fixed top-0 left-0 w-full bg-black text-white py-2 px-4 z-50 flex justify-between items-center">
  <img
    className="w-10"
    src="https://www.kapb.com.my/wp-content/uploads/2020/10/quick_ride_logo.png"
    alt="logo"
  />
  {isCountdownActive && (
    <p className="text-lg font-semibold">
      Ride scheduled in: {countdown} sec
    </p>
  )}
</header>

      <img
        className="w-16 absolute left-5 top-5"
        src="https://www.kapb.com.my/wp-content/uploads/2020/10/quick_ride_logo.png"
        alt="logo"
      />
      <div className="h-screen w-screen">
        <LiveTracking/>
      </div>

      <div className="flex flex-col absolute top-0 w-full justify-end h-screen">
        <div className="h-[30%] p-5 bg-white relative">
          <h5
            ref={panelCloseRef}
            onClick={() => setPanelOpen(false)}
            className="absolute opacity-0 right-6 top-6 text-2xl cursor-pointer"
          >
            <i className="ri-arrow-down-wide-line"></i>
          </h5>
          <h4 className="text-2xl font-semibold">Find a trip</h4>
          <form className='relative py-3' onSubmit={(e) => {
                        submitHandler(e)
                    }}>
            <div className="line absolute h-16 w-1 top-[45%] left-10 bg-gray-700 rounded-full"></div>
            <input
  onClick={() => {
    setPanelOpen(true);
    setActiveField("pickup");
    startSpeechRecognition('pickup');
  }}
  value={pickup}
  onChange={handlePickupChange}
  className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-5"
  type="text"
  placeholder="Add a pick-up location"
/>

<input
  onClick={() => {
    setPanelOpen(true);
    setActiveField("destination");
    startSpeechRecognition('destination');
  }}
  value={destination}
  onChange={handleDestinationChange}
  className="bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3"
  type="text"
  placeholder="Enter your destination"
/>

          </form>

          <div className="">
  {/* Schedule Modal */}
  {showScheduleModal && (
    <ScheduleModal
      onClose={() => setShowScheduleModal(false)} // Close the modal
      onSetTime={(time) => {
        handleSetTime(time);  // Set the time and close the modal
        setShowScheduleModal(false);  // Close the modal after setting the time
      }}
    />
  )}


  {/* Button to open the Schedule Modal */}
  <button
    onClick={() => setShowScheduleModal(true)} // Show the modal
    className="w-full bg-blue-600 text-white py-3 rounded-lg"
  >
    Schedule a Ride
  </button>
</div>

          <button
            onClick={findTrip}
            className="bg-black text-white px-4 py-2 rounded-lg mt-4 w-full"
          >
            Find Trip
          </button>
         

        </div>

        <div ref={panelRef} className="bg-white h-0 overflow-hidden">
          <LocationSearchPanel
            suggestions={
              activeField === 'pickup'
                ? pickupSuggestions
                : destinationSuggestions
            }
            setPanelOpen={setPanelOpen}
            setVehiclePanel={setVehiclePanel}
            setPickup={setPickup}
            setDestination={setDestination}
            activeField={activeField}
          />
        </div>
      </div>

      <div
        ref={vehiclePanelRef}
        className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-5"
      >
        <VehiclePanel 
        selectVehicle={setVehicleType}
        fare={fare}
        setVehicleType={setVehicleType}
          setConfirmRidePanel={setConfirmRidePanel}
          setVehiclePanel={setVehiclePanel}
        />
      </div>

      <div
        ref={confirmRidePanelRef}
        className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-5"
      >
        <ConfirmRide
        createRide={createRide}
        pickup={pickup}
        destination={destination}
        fare={fare}
        vehicleType={vehicleType}
          setConfirmRidePanel={setConfirmRidePanel}
          setVehicleFound={setVehicleFound}
        />
      </div>

      <div
        ref={vehicleFoundRef}
        className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-5"
      >
        <LookingForDriver
        createRide={createRide}
        pickup={pickup}
        destination={destination}
        fare={fare}
        vehicleType={vehicleType} 
        setVehicleFound={setVehicleFound} />
      </div>

      {/* <div
        ref={waitingForDriverRef}
        className="fixed w-full z-10 bottom-0 bg-white px-3 py-10 pt-5"
      >
        <WaitingForDriver 
         ride={ride}
         setVehicleFound={setVehicleFound}
         setWaitingForDriver={setWaitingForDriver}
        waitingForDriver={waitingForDriver} />
      </div> */}
    
    {!showUserTimer && (
  <div
    ref={waitingForDriverRef}
    className="fixed w-full z-10 bottom-0 bg-white px-3 py-10 pt-5"
  >
    <WaitingForDriver 
      ride={ride}
      setVehicleFound={setVehicleFound}
      setWaitingForDriver={setWaitingForDriver}
      waitingForDriver={waitingForDriver} 
    />
  </div>
)}


    {showUserTimer && (
  <UserTimer
    scheduledTime={ride?.scheduledTime}
    onTimerEnd={() => {
      setShowUserTimer(false);      // Hide timer when countdown ends
      setWaitingForDriver(true);    // Show "waiting for driver"
    }}
  />
)}

</div>
  );
};

export default Home;



