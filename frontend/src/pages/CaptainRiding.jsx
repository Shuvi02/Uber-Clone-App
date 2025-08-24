import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import FinishRide from '../components/FinishRide'
import LiveTracking from '../components/LiveTracking'



const CaptainRiding = () => {
const [finishRidePanel, setFinishRidePanel] = useState(false)
const finishRidePanelRef = useRef(null)
const location = useLocation()
    const rideData = location.state?.ride
    console.log(rideData)

  useGSAP(
    function () {
      if (finishRidePanel) {
        gsap.to(finishRidePanelRef.current, {
          transform: "translateY(0)",
        });
      } else {
        gsap.to(finishRidePanelRef.current, {
          transform: "translateY(100%)",
        });
      }
    },
    [finishRidePanel]
  );
  

  return (
    <div className="h-screen relative w-screen flex flex-col">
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

    

      {/* User & Earnings + Statistics (Fixed Layout Issue) */}
      <div className="h-1/5 p-6  flex justify-between relative bg-yellow-400"
      onClick={() => {
        setFinishRidePanel(true)
      }}
      >
      <h5
        className="p-1 text-center w-[95%] absolute top-0"
        onClick={() => {
        
        }}
      >
        <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
      </h5>
      <h4 className='text-xl p-3 mt-6 font-semibold'>4 KM away</h4>
      <button className=' bg-green-600 text-white font-semibold  px-8 h-12 mt-6 rounded-lg'>Complete Ride</button>
      </div>
      <div ref = {finishRidePanelRef}
      
      className="fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-5"
    ><FinishRide ride={rideData} setFinishRidePanel={setFinishRidePanel}/>
     
    </div>
    <div className='h-screen fixed w-screen top-0 z-[-1]'>
                <LiveTracking />
            </div>

    </div>
  )
}

export default CaptainRiding
