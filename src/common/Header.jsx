import React, { Component } from 'react';
import Nav from './Nav';
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from '../components/Home';
import Login from '../components/Login';
import  Register from '../components/Register';
import Profile from '../components/Profile';
import ForgetPassword from "../components/ForgetPassword";
import ResetPassword from '../components/ResetPassword';
import axios from "axios";

 class Header extends Component {

    state = {
        user: {}
    }

    componentDidMount() {
        // Fetch user data from an API or local storage
       axios.get('/user')
             .then((response) => {
                this.setState({ user: response.data });
             })
             .catch((error) => {
               console.log(error);
             })
    }


    setUser = (user) => {
        this.setState({ user: user });
    }

  render() {
    return (
      <Router> 
        <div>

          <Nav user={this.state.user} setUser={this.setUser} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login user={this.state.user} setUser={this.setUser} />} />
            <Route path="/register" element={<Register user={this.state.user} setUser={this.setUser} />} />
            <Route path="/profile" element={<Profile user={this.state.user} />} />
            <Route path="/forget" element={<ForgetPassword />} />
            <Route path="/reset/:id" element={<ResetPassword />} />
          </Routes>

        </div>
      </Router>
    );
  }
}

export default Header