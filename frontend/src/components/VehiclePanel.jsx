import React from 'react'

const VehiclePanel = (props) => {
  return (
    <div>
       <h5
          className="p-1 text-center w-[93%] absolute top-0" 
          onClick={() => {
        props.setVehiclePanel(false)
          }}
        >
          <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
        </h5>
        <h2 className="text-2xl font-semibold mb-5">Choose a Vehicle</h2>

        
        <div onClick={() => {
            props.setConfirmRidePanel(true)
            props.setVehicleType('car')
            //props.selectVehicle('car')
        }} className="flex border-2 active:border-black bg-gray-100 mb-2 rounded-xl w-full p-3 items-center justify-between ">
          <img
            className="h-12"
            src="https://tse1.mm.bing.net/th?id=OIP.FdWWlyFIVeHsjxImA_tDgwAAAA&pid=Api&P=0&h=180"
            alt="car.png"
          />
          <div className="  w-1/2">
            <h4 className="font-medium text-base">
              UberGo{" "}
              <span>
                <i className="ri-user-3-fill">3</i>
              </span>
            </h4>
            <h5 className="font-medium text-sm">2 mins away</h5>
            <p className="font-normal text-xs text-gray-600">
              Affordable, compact rides
            </p>
          </div>
          <h2 className="text-xl font-semibold">₹{props.fare.car}</h2>
        </div>

        <div onClick={() => {
            props.setConfirmRidePanel(true)
            props.setVehicleType('motorcycle')
        }} className="flex border-2 active:border-black bg-gray-100 mb-2 rounded-xl w-full p-3 items-center justify-between ">
          <img
            className="h-12"
            src="https://tse4.mm.bing.net/th?id=OIP.znY96OhfmQ9RecEw45FS_AHaE7&pid=Api&P=0&h=180"
            alt="bike.png"
          />
          <div className="  w-1/2">
            <h4 className="font-medium text-base">
              Motorcycle{" "}
              <span>
                <i className="ri-user-3-fill">1</i>
              </span>
            </h4>
            <h5 className="font-medium text-sm">3 mins away</h5>
            <p className="font-normal text-xs text-gray-600">
              Affordable, Motorcycle rides
            </p>
          </div>
          <h2 className="text-xl font-semibold">₹{props.fare.motorcycle}</h2>
        </div>

        <div onClick={() => {
            props.setConfirmRidePanel(true)
            props.setVehicleType('auto')
        }} className="flex border-2 active:border-black bg-gray-100 mb-2 rounded-xl w-full p-3 items-center justify-between ">
          <img
            className="h-12"
            src="https://tse4.mm.bing.net/th?id=OIP.gERohywpalGF3NjolmHt5wHaE7&pid=Api&P=0&h=180"
            alt="auto.png"
          />
          <div className="  w-1/2">
            <h4 className="font-medium text-base">
              Auto{" "}
              <span>
                <i className="ri-user-3-fill">3</i>
              </span>
            </h4>
            <h5 className="font-medium text-sm">5 mins away</h5>
            <p className="font-normal text-xs text-gray-600">
              Affordable, auto ride
            </p>
          </div>
          <h2 className="text-xl font-semibold">₹{props.fare.auto}</h2>
        </div>
    </div>
  )
}

export default VehiclePanel
