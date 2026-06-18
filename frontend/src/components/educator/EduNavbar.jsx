import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./EduNavbar.css";
import logo from "../../assets/logo.jpg";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="ashram-navbar">
      {/* Left Aspect: Branding with Mini Logo Avatar & Titles */}
      <div className="ashram-brand">
        <div className="ashram-brand__logo-container">
          <img
            src={logo}
            alt="Rishi Chetna Vidyashram Logo"
            className="ashram-brand__logo"
          />
        </div>
        <div className="ashram-brand__text-group">
          <h2 className="ashram-brand__title">Rishi Chetna Vidyashram</h2>
          <span className="ashram-brand__subtitle">
            Educator Portal • Guidance • Enlightenment
          </span>
        </div>
      </div>

      {/* Hamburger Menu Toggle Icon (Visible on Mobile Only) */}
      <button 
        className={`ashram-hamburger ${isOpen ? "open" : ""}`} 
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        <span className="burger-line"></span>
        <span className="burger-line"></span>
        <span className="burger-line"></span>
      </button>

      {/* Right Aspect: Educator Navigation Links & Logout Button */}
      <nav className={`ashram-nav-links ${isOpen ? "mobile-open" : ""}`}>
        <NavLink to="/educator/edudashboard" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Dashboard</NavLink>
        <NavLink to="/educator/my-classes" className="ashram-nav-link" onClick={() => setIsOpen(false)}>My Classes</NavLink>
        <NavLink to="/educator/assignments" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Assignments</NavLink>
        <NavLink to="/educator/attendance" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Attendance</NavLink>
        <NavLink to="/educator/profile" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Profile</NavLink>
        
        <NavLink
          to="/logout"
          className={({ isActive }) =>
            isActive ? "ashram-nav-btn active" : "ashram-nav-btn"
          }
          onClick={() => setIsOpen(false)}
        >
          Log Out
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;