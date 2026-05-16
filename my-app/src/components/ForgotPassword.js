// src/components/ForgotPassword.js
import React from "react";
import { useNavigate } from "react-router-dom";
import './Login.css';

const ForgotPassword = () => {
  const navigate = useNavigate();

  return (
  <div className="container">
    <div className="login-container">
      <h2>Forgot Password</h2>
      <input type="email" placeholder="Enter your email" />
      <button onClick={() => alert("Check your email!")}>Submit</button>
      <p onClick={() => navigate("/")} className="forgot-link">Back to Login</p>
    </div>
    </div>
  );
};

export default ForgotPassword;
