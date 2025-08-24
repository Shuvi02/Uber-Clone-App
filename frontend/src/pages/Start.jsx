import React from 'react'
import { Link } from 'react-router-dom'; 

const Start = () => {
  return (
    <div>
      <div className='bg-cover bg-center bg-[url("https://plus.unsplash.com/premium_photo-1731842686156-74895c29a87b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fHRyYWZmaWMlMjBsaWdodHxlbnwwfHwwfHx8MA==")] h-screen pt-8 flex justify-between flex-col w-full'>
        <img className='w-16 mb-8' src = "https://www.kapb.com.my/wp-content/uploads/2020/10/quick_ride_logo.png"></img>
        <div className='bg-white pb-7 py-4 px-4'>
           <h2 className='text-3xl font-bold'> Get Started for QuickRide </h2>
            <Link to='/login' className='flex item-center justify-center w-full bg-black text-white py-3 rounded mt-5'>Continue</Link> 
        </div>
       </div>
    </div>
  )
}

export default Start
