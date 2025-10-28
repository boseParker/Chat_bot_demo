import React, { useState } from "react";
import "../Login/Login.css";

const Register = ({ onLogin, switchToLogin }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleRegister = () => {
    window.location.href = "http://localhost:8000/api/google-login/";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ fullName, email, password });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="subtitle">Join us and start exploring</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary">
            Register
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button onClick={handleGoogleRegister} className="btn-google">
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
          />
          Register with Google
        </button>

        <p className="switch-text">
          Already have an account?{" "}
          <span onClick={switchToLogin}>Login Here</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
