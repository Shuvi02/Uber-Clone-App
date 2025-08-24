import { createContext, useState } from "react";

export const RideContext = createContext();

export const RideProvider = ({ children }) => {
  const [rideDetails, setRideDetails] = useState(null); // store date, time, pickup, dropoff

  return (
    <RideContext.Provider value={{ rideDetails, setRideDetails }}>
      {children}
    </RideContext.Provider>
  );
};
