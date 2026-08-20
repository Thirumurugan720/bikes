import React from "react";
import "./Login.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Login</h2>
        <p>Welcome Back</p>

        <form className="login-form">
          <label>Email</label>
          <input type="email" placeholder="Enter Email" />

          <label>Password</label>
          <input type="password" placeholder="Enter Password" />

          <button className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;