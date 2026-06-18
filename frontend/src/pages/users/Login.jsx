import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate hook
import "./Login.css";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); // 2. Initialize the navigation function

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const endpoint = isAdmin
      ? "http://localhost:5000/admin-login"
      : "http://localhost:5000/login";

    try {
      const res = await axios.post(endpoint, { email, password });

      alert(res.data.message);

      // 3. Clear form on success
      setEmail("");
      setPassword("");

      // 4. Route handling upon validation success
      if (isAdmin) {
        navigate("/educator/edudashboard"); // Admin Panel
      } else {
        navigate("/dashboard"); // Student dashboard
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          `Something went wrong during ${isAdmin ? "Admin" : "Student"} login.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left Side: Branding info */}
      <div className="login-left">
        <div className="brand-overlay">
          <span className="brand-badge">
            {isAdmin ? "Admin Portal" : "LMS Portal"}
          </span>
          <h1>Rishi Chetna Vidyashram</h1>
          <h2>Knowledge • Guidance • Enlightenment</h2>
          <p>
            {isAdmin
              ? "Welcome to the Administration Console. Manage schedules, courses, users, and review institutional metrics efficiently."
              : "Welcome Back! 👋 Continue your learning journey with us. Access your courses, track your personal progress, and cultivate your skills."}
          </p>
        </div>
      </div>

      {/* Right Side: Glassmorphic Form Card */}
      <div className="login-right">
        <form onSubmit={handleSubmit} className="login-form-card">
          {/* Tab Switcher for Student vs Admin */}
          <div className="login-tabs">
            <button
              type="button"
              className={`tab-btn ${!isAdmin ? "active" : ""}`}
              onClick={() => setIsAdmin(false)}
            >
              Student
            </button>
            <button
              type="button"
              className={`tab-btn ${isAdmin ? "active" : ""}`}
              onClick={() => setIsAdmin(true)}
            >
              Admin
            </button>
          </div>

          <h2>{isAdmin ? "Admin Sign In" : "Login"}</h2>
          <p className="form-subtitle">
            {isAdmin
              ? "Enter your administrator credentials to access the console"
              : "Please enter your credentials to access the portal"}
          </p>

          <div className="form-group">
            <label>Email Address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-wrap">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="toggle-pw"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="forgot-password-container">
            <a href="/forgotpassword" className="forgot-password-link">
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading
              ? "Please wait…"
              : isAdmin
              ? "Access Console"
              : "Sign In"}
          </button>

          {!isAdmin && (
            <p className="register-text">
              Don&apos;t have an account? <a href="/register">Register here</a>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
