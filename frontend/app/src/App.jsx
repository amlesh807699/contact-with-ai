import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Otpverifey from "./pages/Otpverifey";
import Login from "./pages/Login";
import All from "./pages/All";
import Addcontacts from "./pages/Addcontacts";
import AiSearch from "./pages/AiSearch";
import Home from "./pages/Home";
import AZContacts from "./pages/AZContacts";
import Navbar from "./components/Navbar";
import ProtectedRoutes from "./utils/ProtectedRoutes";
import Search from "./pages/Search"
import "./App.css"


const App = () => {
  return (
    <>
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>
    <Router>
      <Navbar></Navbar>
      <Routes>
        
        <Route path="/register" element={<Register />} />
        <Route path="/verify" element={<Otpverifey></Otpverifey>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        
       <Route
  path="/all"
  element={
    <ProtectedRoutes>
      <All />
    </ProtectedRoutes>
  }
/>
<Route
  path="/atoz"
  element={
    <ProtectedRoutes>
      <AZContacts></AZContacts>
    </ProtectedRoutes>
  }
/>

<Route
  path="/search"
  element={
    <ProtectedRoutes>
      <Search></Search>
    </ProtectedRoutes>
  }
/>

<Route
  path="/"
  element={
    <ProtectedRoutes>
      <Home></Home>
    </ProtectedRoutes>
  }
/>

<Route
  path="/add"
  element={
    <ProtectedRoutes>
      <Addcontacts></Addcontacts>
    </ProtectedRoutes>
  }
/>
<Route
  path="/ai"
  element={
    <ProtectedRoutes>
      <AiSearch></AiSearch>
    </ProtectedRoutes>
  }
/>


      
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
    </>
  );
};

export default App;
