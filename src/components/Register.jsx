import React, { Component } from 'react'
import { Link, Navigate } from "react-router-dom";
import axios from "axios";

class Register extends Component {

    state = {
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      message: '',
    }
  
    // Login Form Submit
    handleRegister = (e) => {
      e.preventDefault();
      // const { email, password } = this.state;
  
      const data = {
        name: this.state.name,
        email: this.state.email,
        password: this.state.password,
        password_confirmation: this.state.password_confirmation
      }
      
      axios.post('/register', data)
        .then((response) => {
          localStorage.setItem('token', response.data.token);
          this.setState({
            loggedIn: true,
            message: response.data.message
          })
          this.props.setUser(response.data.user);
        })
        .catch((error) => {
          console.log(error);
        });
    }


   render() {


     // After Register Redirect to Profile Page
        if (this.state.loggedIn) {
          return <Navigate to={"/profile"} />;
        }

      return (
        <div>
          {" "}
          <br></br>
          <div class="row">
            <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
              <h3 class="text-center jumbotron-title display-6 mb-3">
                Register Account
              </h3>

              <form onSubmit={this.handleRegister}>
                <div class="mb-3">
                  <label for="Username" class="form-label">
                    User Name
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    name="name"
                    placeholder="Enter your username"
                    required
                    onChange={(e) => this.setState({ name: e.target.value })}
                  />
                </div>
                <div class="mb-3">
                  <label for="Email" class="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    class="form-control"
                    name="email"
                    placeholder="Enter your email"
                    required
                    onChange={(e) => this.setState({ email: e.target.value })}
                  />
                </div>
                <div class="mb-3">
                  <label for="Password" class="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    class="form-control"
                    name="password"
                    placeholder="Enter your password"
                    required
                    onChange={(e) => this.setState({ password: e.target.value })}
                  />
                </div>
                <div class="mb-3">
                  <label for="ConfirmPassword" class="form-label">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    class="form-control"
                    name="password_confirmation"
                    placeholder="Confirm your password"
                    required
                    onChange={(e) => this.setState({ password_confirmation: e.target.value })}
                  />
                </div>
                <div id="emailHelp" class="form-text text-end">
                  Already have an account? <Link to="/login">Login Here</Link>
                </div>
                <button type="submit" class="btn btn-primary">
                  Register
                </button>
              </form>
            </div>
          </div>
        </div>
      );
    }
}

export default Register