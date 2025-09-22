import React, { Component } from 'react'
import { Navigate } from "react-router-dom";

class Profile extends Component {
  render() {

          let name;
          let email;
          if(this.props.user){ 
            name = this.props.user.name;
            email = this.props.user.email;
          }

          if(!localStorage.getItem("token")){
            return <Navigate to={"/login"} />;
          }

    return (
      <div>
        {" "}
        <br></br>
        <div class="row">
          <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
            <h3 class="text-center jumbotron-title display-5">User Profile</h3>
            <p class="text-center">Welcome to your profile page!</p>
              <ul class="list-group">
                <li class="list-group-item">Name: {name}</li>
                <li class="list-group-item">Email: {email}</li>
              </ul>
          </div>
        </div>
      </div>
    );
  }
}

export default Profile