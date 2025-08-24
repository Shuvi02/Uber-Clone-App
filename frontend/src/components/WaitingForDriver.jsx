import React, { useEffect } from 'react';

const WaitingForDriver = (props) => {
  useEffect(() => {
    const speak = (message, delay = 0) => {
      setTimeout(() => {
        const speech = new SpeechSynthesisUtterance(message);
        speech.lang = "en-US";
        speech.rate = 1;
        speech.pitch = 1;

        // Get all available voices
        const voices = window.speechSynthesis.getVoices();

        // Set the voice to the first male voice available
        const maleVoice = voices.find(voice => voice.name.includes("Male"));
        if (maleVoice) {
          speech.voice = maleVoice;
        }

        window.speechSynthesis.speak(speech);
      }, delay);
    };

    if (props.ride) {
      const captainName = props.ride?.captain?.fullname?.firstname;
      const otp = props.ride?.otp;

      
      if (captainName && otp) {
        speak(`Your captain is ${captainName}`, 0); // Speak captain's name immediately
       
        speak(`Please share your OTP`, 2000); // After 2 seconds
  
        // Speak OTP digits one by one with 400ms gap per digit
        otp.split('').forEach((digit, index) => {
          speak(digit, 3000 + index * 400); // starts at 3s, then 3.4s, 3.8s, etc.
        });
  
        // Speak "to proceed" after OTP is done (adjust time based on OTP length)
        const totalOtpDuration = otp.length * 400;
        speak(`to proceed`, 3000 + totalOtpDuration + 1000); // Add e
      }
    }
  }, [props.ride]);

  return (
    <div>
      <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => {
        props.waitingForDriver(false);
      }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>

      <div className='flex items-center justify-between'>
        <img className='h-12' src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg" alt="" />
        <div className='text-right'>
          <h2 className='text-lg font-medium capitalize'>{props.ride?.captain.fullname.firstname}</h2>
          <h4 className='text-xl font-semibold -mt-1 -mb-1'>{props.ride?.captain.vehicle.plate}</h4>
          <p className='text-sm text-gray-600'>Maruti Suzuki Alto</p>
          <h1 className='text-lg font-semibold'> {props.ride?.otp} </h1>
        </div>
      </div>

      <div className='flex gap-2 justify-between flex-col items-center'>
        <div className='w-full mt-5'>
          <div className='flex items-center gap-5 p-3 border-b-2'>
            <i className="ri-map-pin-user-fill"></i>
            <div>
              <h3 className='text-lg font-medium'>562/11-A</h3>
              <p className='text-sm -mt-1 text-gray-600'>{props.ride?.pickup}</p>
            </div>
          </div>
          <div className='flex items-center gap-5 p-3 border-b-2'>
            <i className="text-lg ri-map-pin-2-fill"></i>
            <div>
              <h3 className='text-lg font-medium'>562/11-A</h3>
              <p className='text-sm -mt-1 text-gray-600'>{props.ride?.destination}</p>
            </div>
          </div>
          <div className='flex items-center gap-5 p-3'>
            <i className="ri-currency-line"></i>
            <div>
              <h3 className='text-lg font-medium'>₹{props.ride?.fare} </h3>
              <p className='text-sm -mt-1 text-gray-600'>Cash Cash</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingForDriver;
