import React, { Component } from 'react'

class Profile extends Component {
  render() {
    return (
      <div>
        {" "}
        <br></br>
        <div class="row">
          <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
            <h3 class="text-center jumbotron-title display-5">User Profile</h3>
            <p class="text-center">Welcome to your profile page!</p>
            <ul class="list-group">
              <li class="list-group-item">Name: John Doe</li>
              <li class="list-group-item">Email: john.doe@example.com</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
}

export default Profile