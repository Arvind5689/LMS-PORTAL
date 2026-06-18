import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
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
            Knowledge • Guidance • Enlightenment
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

      {/* Right Aspect: Navigation Links & Action Button */}
      <nav className={`ashram-nav-links ${isOpen ? "mobile-open" : ""}`}>
        <NavLink to="/" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Home</NavLink>
        <NavLink to="./about" className="ashram-nav-link" onClick={() => setIsOpen(false)}>About Us</NavLink>
        <NavLink to="/courses" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Resources</NavLink>
        <NavLink to="/blogs" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Blogs</NavLink>
        <NavLink to="/contact" className="ashram-nav-link" onClick={() => setIsOpen(false)}>Contact</NavLink>
        
        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive ? "ashram-nav-btn active" : "ashram-nav-btn"
          }
          onClick={() => setIsOpen(false)}
        >
          Log In
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;