import React, { Component } from 'react'
import Nav from './Nav'
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from '../components/Home';
import Login from '../components/Login';
import  Register from '../components/Register';
import Profile from '../components/Profile';
import ForgetPassword from "../components/ForgetPassword";

 class Header extends Component {
  render() {
    return (
      <Router> 
        <div>

          <Nav />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/forget" element={<ForgetPassword />} />
          </Routes>

        </div>
      </Router>
    );
  }
}

export default Header