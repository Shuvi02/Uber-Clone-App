import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useContext } from "react";
import {SocketContext} from '../context/SocketContext'
import { useNavigate } from "react-router-dom";
import LiveTracking from '../components/LiveTracking'
import { useLocation } from "react-router-dom";


const Riding = () => {
  const location = useLocation()
  const { ride } = location.state || {} // Retrieve ride data
  const { socket } = useContext(SocketContext)
  const navigate = useNavigate()

  socket.on("ride-ended", () => {
     navigate('/home')
      // navigate('/user-timer', { state: { ride } })
  })


  return (
    <div className="h-screen flex flex-col ">
    <Link to='/home' className="fixed right-2 top-2 h-10 w-10 bg-white flex items-center justify-center rounded-full">
        <i className="text-lg font-medium ri-home-5-line"></i>
    </Link>
      <div className=" h-1/2 ">
        <LiveTracking/>
       
      </div>

      <div className="h-1/2 p-4">
        <div className="flex items-center justify-between">
          <img
            className="h-12"
            src="https://tse1.mm.bing.net/th?id=OIP.FdWWlyFIVeHsjxImA_tDgwAAAA&pid=Api&P=0&h=180"
            alt="car.png"
          />
          <div className="text-right">
            <h2 className="text-lg font-medium"> {ride?.captain.fullname.firstname}</h2>
            <h4 className="text-xl font-semibold -mt-1 -mb-1 ">{ride?.captain.vehicle.plate}</h4>
            <p className="text-sm font-semibold">Maruti Suzuki Alto</p>
          </div>
        </div>

        <div className="flex gap-2 justify-between flex-col items-center">
          <div className="w-full mt-5">
            {/* Address Section */}

            {/* Destination Section */}
            <div className="flex items-center gap-5 p-3 border-b-2">
              <i className="text-lg ri-map-pin-2-fill"></i>
              <div>
                <h3 className="text-lg font-medium">562/11-A</h3>
                <p className="text-sm -mt-1 text-gray-600">
                {ride?.destination}
                </p>
              </div>
            </div>

            {/* Payment Section */}
            <div className="flex items-center gap-5 p-3 border-b-2">
              <i className="text-lg ri-currency-line"></i>
              <div>
                <h3 className="text-lg font-medium">₹{ride?.fare}</h3>
                <p className="text-sm -mt-1 text-gray-600">Cash Payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-5">
  <button className="w-full m-3 mb-1 text-center bg-green-600 text-white font-semibold p-2 rounded-lg hover:bg-green-700 transition duration-300">
    Cash payment accepted
  </button>
</div>

    </div>
  );
};

export default Riding;
