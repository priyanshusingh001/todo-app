import React from "react";
import { Link } from "react-router-dom";
import "./signup.css";

const Signup = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="form-title">Create Your Account</h2>
        <p className="form-subtitle">
          Join TaskFlow and start managing your tasks effortlessly.
        </p>

        <input
          className="form-control"
          type="text"
          placeholder="Full Name"
        />
        <input
          className="form-control"
          type="email"
          placeholder="Email Address"
        />
        <input
          className="form-control"
          type="password"
          placeholder="Password"
        />

        <button className="auth-btn">Sign Up</button>

        <p className="switch-text">
          Already have an account? <Link to="/signin">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
