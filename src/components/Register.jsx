import React, { Component } from 'react'
import { Link } from "react-router-dom";

class Register extends Component {
   render() {
      return (
        <div>
          {" "}
          <br></br>
          <div class="row">
            <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
              <h3 class="text-center jumbotron-title display-6 mb-3">Register Account</h3>
  
              <form>
                <div class="mb-3">
                  <label for="Username" class="form-label">
                    User Name
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Enter your username"  
                  />
                </div>
                <div class="mb-3">
                  <label for="Email" class="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    class="form-control"
                    placeholder="Enter your email"   
                  />
                </div>
                <div class="mb-3">
                  <label for="Password" class="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    class="form-control"
                    placeholder="Enter your password"
                  />
                </div>
                <div class="mb-3">
                  <label for="ConfirmPassword" class="form-label">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    class="form-control"
                    placeholder="Confirm your password"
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