import React, {useContext} from 'react'
import {CaptainDataContext} from "../context/CaptainContext"

const CaptainDetails = () => {

  const {captain} = useContext(CaptainDataContext)

  return (
    <div>
      <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              className="h-10 w-10 rounded-full object-cover"
              src="https://techbriefly.com/wp-content/uploads/2023/02/AI-impersonation-Fake-name-generators-this-person-does-not-exist-images-and-more-1.jpg"
              alt="Driver Profile"
            />
            <h4 className="text-lg font-medium capitalize">{captain.fullname.firstname + " " + captain.fullname.lastname}
</h4>
          </div>
          <div>
            <h4 className="text-xl font-semibold">₹295.25</h4>
            <p className="text-sm font-medium text-gray-600">Earned</p>
          </div>
        </div>

        {/* Statistics Section (Aligned with User Info) */}
        <div className="flex p-3 mt-6 bg-gray-50 rounded-full justify-between items-center ">
          <div className="text-center">
            <i className="text-3xl font-thin ri-timer-2-line"></i>
            <h5 className="text-lg font-medium">10.2</h5>
            <p className="text-sm text-gray-600">Hours Online</p>
          </div>
          <div className="text-center">
            <i className="text-3xl font-thin ri-speed-up-line"></i>
            <h5 className="text-lg font-medium">10.2</h5>
            <p className="text-sm text-gray-600">Trips Completed</p>
          </div>
          <div className="text-center">
            <i className="text-3xl font-thin ri-booklet-line"></i>
            <h5 className="text-lg font-medium">5.0</h5>
            <p className="text-sm text-gray-600">Ratings</p>
          </div>
        </div>
    </div>
  )
}

export default CaptainDetails
