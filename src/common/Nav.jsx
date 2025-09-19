import React, { Component } from 'react'
import { Link, Navigate } from "react-router-dom";

class Nav extends Component {

    state = {
      loggedOut: ''
    }

    logout = () => {
      //  localStorage.clear();
      localStorage.removeItem("token");
      this.props.setUser({});
    }

  render() {
    let buttons;
    let profile;

    if (localStorage.getItem("token")) {
      buttons = (
        <div onClick={this.logout}>
          <Link to="/" class="nav-link">
            Logout
          </Link>
        </div>
      );
      profile = (
        <div>
          <Link to="/profile" class="nav-link">
            Profile
          </Link>
        </div>
      );
    } else {
      buttons = (
        <div>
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
        </div>
      );
    }

    // After Logout Redirect to Home Page
    if (this.state.loggedOut) {
      return <Navigate to={"/"} />;
    }

    return (
      <div>
        <nav class="navbar navbar-expand-lg  navbar-dark bg-dark">
          <div class="container-fluid">
            <Link to="/" class="navbar-brand">
              TechGuruConsult
            </Link>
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

                <li class="nav-item">{profile}</li>
              </ul>

              <span class="navbar-text">{buttons}</span>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

export default Nav