import React, { Component } from 'react'
import Nav from './Nav'
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from '../components/Home';

 class Header extends Component {
  render() {
    return (
      <Router> 
        <div>

          <Nav />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<h2>Register Page</h2>} />
          </Routes>

        </div>
      </Router>
    );
  }
}

export default Header