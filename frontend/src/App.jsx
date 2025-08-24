import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Start from "./pages/Start"; // Ensure this component exists
import UserLogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import CaptainLogin from "./pages/CaptainLogin";
import CaptainSignup from "./pages/CaptainSignup";
import Home from "./pages/Home";
import UserProtectWrapper from "./pages/UserProtectWrapper";
import UserLogout from "./pages/UserLogout";
import CaptainHome from "./pages/CaptainHome";
import CaptainProtectWrapper from "./pages/CaptainProtectWrapper";
import CaptainLogout from './pages/CaptainLogout'
import Riding from "./pages/Riding";
import CaptainRiding from "./pages/CaptainRiding"
import 'remixicon/fonts/remixicon.css'
import Timer from "./components/CaptainTimer";
import UserTimer from "./components/UserTimer";
import ConfirmRidePopUp from "./components/ConfirmRidePopUp";
import WaitingForDriver from "./components/WaitingForDriver";


const App = () => {
  return (
    <div>
    
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/confirm-ride" element={<ConfirmRidePopUp />} />
        <Route path="/waiting-for-driver" element={<WaitingForDriver />} />
        <Route path='/riding' element={<Riding/>} />
        <Route path='/captain-riding' element={<CaptainRiding/>} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-signup" element={<CaptainSignup />} />
        <Route
          path="/home"
          element={
            <UserProtectWrapper>
              <Home />
            </UserProtectWrapper>
          }
        />
        <Route
          path="/user/logout"
          element={
            <UserProtectWrapper>
              <UserLogout />
            </UserProtectWrapper>
          }
        />

        <Route path='/captain-home' element={
          <CaptainProtectWrapper>
            <CaptainHome/>
          </CaptainProtectWrapper>
        } />

<Route path='/captain/logout' element={
          <CaptainProtectWrapper>
            <CaptainLogout />
          </CaptainProtectWrapper>
        } />

        <Route path='/captain-timer' element={<Timer />} />
        <Route path='/user-timer' element={<UserTimer />} />

        
      </Routes>
    </div>
  );
};

export default App;
