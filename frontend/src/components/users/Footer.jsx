import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="ashram-footer">
      {/* Top Welcome Title Section */}
      <div className="ashram-footer__header">
        <h3 className="ashram-footer__title">
          Welcome to Our Virtual Learning Space
        </h3>
        <p className="ashram-footer__description">
          Access your personalized courses, ashram announcements, scriptural study materials, 
          and spiritual track progress through this integrated management system.
        </p>
      </div>

      <hr className="ashram-footer__divider" />

      {/* Navigational Links Grid */}
      <div className="ashram-footer__grid">
        <div className="ashram-footer__section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="ashram-footer__section">
          <h4>Support</h4>
          <Link to="/help">Help Center</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

        <div className="ashram-footer__section">
          <h4>Connect</h4>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="ashram-footer__bottom">
        <p>© 2026 Rishi Chetna Vidyashram LMS. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;