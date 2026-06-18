import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./AdminSidebar.css";

const AdminSidebar = () => {
  const location = useLocation();
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);

  // Helper function to check if a link is active
  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <aside className="admin-sidebar">
      {/* Sidebar Header / Branding */}
      <div className="admin-sidebar__brand">
        <h2 className="admin-sidebar__logo">Rishi Chetna</h2>
        <span className="admin-sidebar__subtitle">Educator Portal</span>
      </div>

      {/* Navigation Links */}
      <nav className="admin-sidebar__nav">
        <ul className="admin-sidebar__menu">
          
          <li className="admin-sidebar__item">
            <Link to="/admin/dashboard" className={`admin-sidebar__link ${isActive("/admin/dashboard")}`}>
              <span className="admin-sidebar__icon">📊</span>
              Dashboard
            </Link>
          </li>

          {/* Collapsible Course Management Menu */}
          <li className="admin-sidebar__item">
            <button 
              onClick={() => setIsCoursesOpen(!isCoursesOpen)} 
              className={`admin-sidebar__link admin-sidebar__dropdown-btn ${isCoursesOpen ? "open" : ""}`}
            >
              <div className="admin-sidebar__link-content">
                <span className="admin-sidebar__icon">📚</span>
                Course Manager
              </div>
              <span className="admin-sidebar__arrow">{isCoursesOpen ? "▼" : "▶"}</span>
            </button>
            
            {isCoursesOpen && (
              <ul className="admin-sidebar__submenu">
                <li>
                  <Link to="/admin/courses/manage" className={isActive("/admin/courses/manage")}>
                    All Courses
                  </Link>
                </li>
                <li>
                  <Link to="/admin/courses/create" className={isActive("/admin/courses/create")}>
                    Create Course
                  </Link>
                </li>
                <li>
                  <Link to="/admin/categories" className={isActive("/admin/categories")}>
                    Categories
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li className="admin-sidebar__item">
            <Link to="/admin/students" className={`admin-sidebar__link ${isActive("/admin/students")}`}>
              <span className="admin-sidebar__icon">👥</span>
              Student Directory
            </Link>
          </li>

          <li className="admin-sidebar__item">
            <Link to="/admin/announcements" className={`admin-sidebar__link ${isActive("/admin/announcements")}`}>
              <span className="admin-sidebar__icon">📢</span>
              Announcements
            </Link>
          </li>

          <li className="admin-sidebar__item">
            <Link to="/admin/analytics" className={`admin-sidebar__link ${isActive("/admin/analytics")}`}>
              <span className="admin-sidebar__icon">📈</span>
              Progress Reports
            </Link>
          </li>

          <li className="admin-sidebar__item">
            <Link to="/admin/settings" className={`admin-sidebar__link ${isActive("/admin/settings")}`}>
              <span className="admin-sidebar__icon">⚙️</span>
              LMS Settings
            </Link>
          </li>

        </ul>
      </nav>

      {/* User Quick Profile Bottom Box */}
      <div className="admin-sidebar__footer">
        <div className="admin-sidebar__avatar">👤</div>
        <div className="admin-sidebar__user-info">
          <p className="admin-sidebar__username">Acharya Dev</p>
          <Link to="/logout" className="admin-sidebar__logout">Sign Out</Link>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;