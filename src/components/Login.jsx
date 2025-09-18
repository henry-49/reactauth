import React, { Component } from 'react'
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
class Login extends Component {
  render() {
    return (
      <div>
        {" "}
        <br></br>
        <div class="row">
          <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
            <h3 class="text-center jumbotron-title display-5">Login Account</h3>

            <form>
              <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">
                  Email address
                </label>
                <input
                  type="email"
                  class="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                />
              </div>
              <div class="mb-3">
                <label for="exampleInputPassword1" class="form-label">
                  Password
                </label>
                <input
                  type="password"
                  class="form-control"
                  id="exampleInputPassword1"
                />
              </div>
              <div id="emailHelp" class="form-text text-end">
                Forget Password ? <Link to="/forget">Click Here</Link>
              </div>
              <button type="submit" class="btn btn-primary">
                Login
              </button>

            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default Login