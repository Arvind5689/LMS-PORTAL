import React, { useState } from "react";
import "./ForgetPassword.css"; // Reuses the fully responsive login styles
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false); // Controls success view

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/forgot-password", { email });
      alert(res.data.message);
      setIsSent(true); // Switches card view to success guidance
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-container">
      
      {/* Left Side: Branding info */}
      <div className="login-left">
        <div className="brand-overlay">
          <span className="brand-badge">Security Portal</span>
          <h1>Rishi Chetna Vidyashram</h1>
          <h2>Knowledge • Guidance • Enlightenment</h2>
          <p>
            Protecting your account security is our priority. Follow the quick verification instructions sent to your email address to recover your dashboard access safely.
          </p>
        </div>
      </div>

      {/* Right Side: Glassmorphic Form Card */}
      <div className="login-right">
        <div className="login-form-card">
          
          {!isSent ? (
            /* --- Initial State: Request Link --- */
            <form onSubmit={handleSubmit}>
              <h2>Reset Password</h2>
              <p className="form-subtitle">
                Enter your registered email address below, and we will send you instructions to securely reset your password.
              </p>

              <div className="form-group">
                <label>Email Address</label>
                <input 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  type="email" 
                  placeholder="name@example.com" 
                  required 
                />
              </div>

              <button type="submit" className="login-btn">
                Send Recovery Link
              </button>

              <p className="register-text">
                Remember your password? <a href="/login">Back to Sign In</a>
              </p>
            </form>
          ) : (
            /* --- Success State: Post-Submission --- */
            <div className="success-state">
              <div className="success-icon">✉️</div>
              <h2>Check your Email</h2>
              <p className="form-subtitle">
                We've sent a secure recovery link to <strong>{email}</strong>. Please check your inbox and click the link to configure a new password.
              </p>
              
              <button 
                type="button" 
                className="login-btn secondary-btn"
                onClick={() => setIsSent(false)}
              >
                Resend Email
              </button>

              <p className="register-text">
                Finished? <a href="/login">Return to Sign In</a>
              </p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default ForgotPassword;