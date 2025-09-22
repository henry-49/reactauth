import React, { Component } from 'react'
import { Link } from "react-router-dom";
import axios from "axios";

 class ForgetPassword extends Component {
   state = {
     email: "",
     message: "",
     
   };

   handleSubmit = (e) => {
     e.preventDefault();

     // Handle password reset logic here
     const data = {
         email: this.state.email,
       }
       
       axios.post("/forget-password", data)
         .then((response) => {
           this.setState({ message: response.data.message });
           document.getElementById("forgetForm").reset();
         })
         .catch((error) => {
           this.setState({ message: error.response.data.message });
         });
     }

   render() {

        // Show Error Message
        let error = "";
        if (this.state.message) {
          error = (<div className="alert alert-danger" role="alert">{this.state.message}</div>);
        }

     return (
       <div>
         {" "}
         <br></br>
         <div class="row">
           <div class="jumbotron bg-light col-lg-4 p-5 offset-lg-4">
             <h3 class="text-center jumbotron-title display-5">
               Forget Password
             </h3>

             <form onSubmit={this.handleSubmit} id="forgetForm">
              { error }
               <div class="mb-3">
                 <label for="Email" class="form-label">
                   Email address
                 </label>
                 <input
                   type="email"
                   name="email"
                   class="form-control"
                   placeholder="Enter your email"
                   required
                   onChange={(e) => this.setState({ email: e.target.value })}
                 />
               </div>

               <div id="emailHelp" class="form-text text-end">
                 Remembered your password? <Link to="/login">Login Here</Link>
               </div>
               <button type="submit" class="btn btn-primary">
                 Reset Password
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

export default ForgetPassword