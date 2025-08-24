import React, { useRef, useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import CaptainDetails from "../components/CaptainDetails";
import RidePopUp from "../components/RidePopUp";
import ConfirmRidePopUp from "../components/ConfirmRidePopUp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SocketContext } from "../context/SocketContext";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";

const CaptainHome = () => {
  const [ridePopupPanel, setRidePopupPanel] = useState(false);
  const [confirmRidePopupPanel, setConfirmRidePopupPanel] = useState(false);
  const ridePopupPanelRef = useRef(null);
  const confirmRidePopupPanelRef = useRef(null);
  const [ride, setRide] = useState(null);

  const { socket } = useContext(SocketContext);
  const { captain } = useContext(CaptainDataContext);

  useEffect(() => {
    socket.emit('join', { userId: captain._id, userType: 'captain' });

    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
          socket.emit('update-location-captain', {
            userId: captain._id,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          });
        });
      }
    };

    const locationInterval = setInterval(updateLocation, 10000);
    updateLocation();

  //   return () => clearInterval(locationInterval);
  }, []);

  socket.on('new-ride', (data) => {
    //console.log(data);
    setRide(data);
    setRidePopupPanel(true);
  });
  
//   async function confirmRide() {

//     const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/confirm`, {

//         rideId: ride._id,
//         captainId: captain._id,


//     }, {
//         headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//     })

//     setRidePopupPanel(false)
//     setConfirmRidePopupPanel(true)

// }
async function confirmRide() {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/confirm`,
      {
        rideId: ride._id // Only sending rideId as required by backend
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Handle successful confirmation
    setRidePopupPanel(false);
    setConfirmRidePopupPanel(true);
    
    // Optional: Use the response data
    console.log("Ride confirmed:", response.data.ride);
    
    // If you need to update state with the confirmed ride:
    // setCurrentRide(response.data.ride);

  } catch (error) {
    console.error("Ride confirmation failed:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });

    // User-friendly error handling
    if (error.response) {
      // Backend returned an error response
      switch (error.response.status) {
        case 400:
          alert(`Validation error: ${error.response.data.errors?.[0]?.msg || 'Invalid data'}`);
          break;
        case 404:
          alert(error.response.data.message || 'Ride not found');
          break;
        case 500:
          alert('Server error. Please try again later.');
          break;
        default:
          alert('Failed to confirm ride');
      }
    } else {
      alert('Network error. Please check your connection.');
    }
  }
}
  useGSAP(
    function () {
      if (ridePopupPanel) {
        gsap.to(ridePopupPanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(ridePopupPanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [ridePopupPanel]
  );

  useGSAP(
    function () {
      if (confirmRidePopupPanel) {
        gsap.to(confirmRidePopupPanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(confirmRidePopupPanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [confirmRidePopupPanel]
  );

  return (
    <div className="h-screen w-screen flex flex-col">
      {/* Top Navigation */}
      <div className="fixed p-6 top-0 flex items-center justify-between w-screen">
        <img
          className="w-16 absolute left-5 top-5"
          src="https://www.kapb.com.my/wp-content/uploads/2020/10/quick_ride_logo.png"
          alt="Quick Ride Logo"
        />
        <Link
          to="/captain-home"
          className="fixed right-2 top-2 h-10 w-10 bg-white flex items-center justify-center rounded-full"
        >
          <i className="text-lg font-medium ri-logout-box-r-line"></i>
        </Link>
      </div>

      {/* Image Section */}
      <div className="h-3/5">
        <img
          className="w-full h-full object-cover"
          src="https://miro.medium.com/max/1280/0*gwMx05pqII5hbfmX.gif"
          alt="Temporary Ride Image"
        />
      </div>

      {/* User & Earnings + Statistics */}
      <div className="h-2/5 p-6">
        <CaptainDetails />
      </div>

      {/* Ride PopUp Panel */}
      <div ref={ridePopupPanelRef} className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-5">
        <RidePopUp 
          ride={ride}
          setRidePopupPanel={setRidePopupPanel} 
          setConfirmRidePopupPanel={setConfirmRidePopupPanel} 
          confirmRide={confirmRide}  
        />
      </div>

      {/* Confirm Ride PopUp Panel */}
      <div ref={confirmRidePopupPanelRef} className="fixed w-full h-screen z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-5">
        <ConfirmRidePopUp 
          ride={ride} 
          setConfirmRidePopupPanel={setConfirmRidePopupPanel} 
          setRidePopupPanel={setRidePopupPanel} 
        />
      </div>

    </div>
  );
};

export default CaptainHome;
