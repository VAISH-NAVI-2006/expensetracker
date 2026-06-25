import React from "react";
import "./Register.css";

function Register() {
  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2>Register</h2>

        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button type="submit">Register</button>
      </form>
    </div>
  );
  
}

export default Register;