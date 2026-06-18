import React from "react";
import "./HeroSection.css";


const HeroSection = () => {
  return (
    <section className="hero-container">
      <div className="hero-wrapper">
        
        {/* Left Side: Content & Action Buttons */}
        <div className="hero-content">
          <span className="hero-badge">✨ Discover Your Potential</span>
          <h1 className="hero-title">
            Learn <span className="text-gradient">Anytime</span>, Anywhere
          </h1>
          <p className="hero-subtitle">
            Upgrade your skills with our curated online courses. Learn from industry 
            experts, master your craft, and grow your career on your own schedule.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Browse Courses</button>
          </div>
        </div>

        {/* Right Side: Visual Asset */}
        <div className="hero-main-image"></div>

      </div>
    </section>
  );
};

export default HeroSection;