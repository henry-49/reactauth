import React, { Component } from 'react'
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";

class Nav extends Component {
  render() {
    return (
      <div>
        <nav class="navbar navbar-expand-lg  navbar-dark bg-dark">
          <div class="container-fluid">
            <a class="navbar-brand" href="#">
              Tech Guru Consult
            </a>
            <button
              class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarText"
              aria-controls="navbarText"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarText">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item">
                  <Link to="/" class="nav-link active" aria-current="page">
                    Home
                  </Link>
                </li>

                <li class="nav-item">
                  <Link to="/profile" class="nav-link">
                    Profile
                  </Link>
                </li>
              </ul>
              
              <span class="navbar-text">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                  <li class="nav-item">
                    <Link to="/login" class="nav-link">
                      Login
                    </Link>
                  </li>

                  <li class="nav-item">
                    <Link to="/register" class="nav-link">
                      Register
                    </Link>
                  </li>
                </ul>
              </span>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

export default Nav