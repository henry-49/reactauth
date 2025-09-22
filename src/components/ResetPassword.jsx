import React, { Component } from 'react';
import { Link, Navigate } from "react-router-dom";
import axios from "axios";

class ResetPassword extends Component {

      state = {
      token: '',
      email: '',
      password: '',
      password_confirmation: '',
      message: '',
    }

     handleReset = (e) => {
          e.preventDefault();
          // const { email, password } = this.state;
      
          const data = {
            token: this.state.token,
            email: this.state.email,
            password: this.state.password,
            password_confirmation: this.state.password_confirmation
          }

          axios.post('/reset-password', data)
            .then((response) => {
              this.setState({ message: response.data.message });
              document.getElementById("resetForm").reset();
            })
            .catch((error) => {
              this.setState({ message: error.response.data.message });
            });
        }

  render() {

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
                <h3 class="text-center jumbotron-title display-6 mb-3">
                Reset Account Password
                </h3>

                <form onSubmit={this.handleReset} id="resetForm">
                    { error }
                <div class="mb-3">
                    <label for="Token" class="form-label">
                    Pin Code
                    </label>
                    <input
                    type="text"
                    class="form-control"
                    name="token"
                    placeholder="Enter your token"
                    required
                    onChange={(e) => this.setState({ token: e.target.value })}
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
                    New Password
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
                    Reset Password
                </button>
                </form>
            </div>
            </div>
        </div>
    )
  }
}

export default ResetPassword