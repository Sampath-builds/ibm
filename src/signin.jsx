import React, { useState } from "react";
import "./signin.css";

export default function SignIn({ onSwitch, onLogin }) {
  const [formData, setFormData] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign-in data:", formData);

    // ✅ Dummy login validation
    if (formData.usernameOrEmail && formData.password) {
      alert("Login successful!");
      onLogin(); // Go to FrontPage
    } else {
      alert("Please enter valid credentials");
    }
  };

  return (
    <div className="signin-container">
      <form className="signin-form" onSubmit={handleSubmit}>
        <h2 className="signin-title">Sign In</h2>

        {/* Username or Email */}
        <div className="form-group">
          <label>Email or Username</label>
          <input
            type="text"
            name="usernameOrEmail"
            placeholder="Enter your email or username"
            value={formData.usernameOrEmail}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit */}
        <button type="submit" className="signin-btn">
          Sign In
        </button>

        {/* Switch to Signup */}
        <p className="signup-text">
          Don’t have an account?{" "}
          <button
            type="button"
            className="signup-btn"
            onClick={() => onSwitch("signup")}
          >
            Sign Up
          </button>
        </p>
      </form>
    </div>
  );
}
