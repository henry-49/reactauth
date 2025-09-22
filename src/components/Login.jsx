import React, { Component } from 'react'
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
class Login extends Component {

  state = {
    email: '',
    password: '',
    message: '',
    loggedIn: false
  }

  // Login Form Submit
  handleLogin = (e) => {
    e.preventDefault();
    // const { email, password } = this.state;

    const data = {
      email: this.state.email,
      password: this.state.password
    }
    
    axios.post('/login', data)
      .then((response) => {
        localStorage.setItem('token', response.data.token);
        this.setState({
          loggedIn: true,
          message: response.data.message
        })
        this.props.setUser(response.data.user);
      })
      .catch((error) => {
        this.setState({ message: error.response.data.message });
      });
  }

  render() {

    if(localStorage.getItem("token")){
      return <Navigate to={"/profile"} />;
    }

    // After Login Redirect to Profile Page
    // if (this.state.loggedIn) {
    //   return <Navigate to={"/profile"} />;
    // }

    // Show Error Message
    let error = "";
    if (this.state.message) {
      error = (
        <div className="alert alert-danger" role="alert">
          {this.state.message}
        </div>
      );
    }

    return (
      <div>
        {" "}
        <br></br>
        <div class="row">
          <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
            <h3 class="text-center jumbotron-title display-5">Login Account</h3>

            <form onSubmit={this.handleLogin}>
              {error}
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

              <div id="emailHelp" class="form-text text-end">
                Forget Password ? <Link to="/forget">Click Here</Link>
              </div>

              <button type="submit" class="btn btn-primary">
                Login
              </button>

              <div id="emailHelp" class="form-text text-center">
                Don't have an account ?{" "}
                <Link to="/register">Register Here</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default Login