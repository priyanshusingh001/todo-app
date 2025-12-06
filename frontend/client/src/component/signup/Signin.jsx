import React from "react";
import { Link } from "react-router-dom";
import "./signin.css";

const Signin = () => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="form-title">Welcome Back</h2>
        <p className="form-subtitle">
          Sign in to continue managing your tasks and productivity goals.
        </p>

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

        <div className="form-options">
          <label>
            <input type="checkbox" /> Remember Me
          </label>
          <a href="/forgot-password" className="forgot-link">
            Forgot Password?
          </a>
        </div>

        <button className="auth-btn">Sign In</button>

        <p className="switch-text">
          Don't have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
