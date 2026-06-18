import React from "react";
import { Link } from "react-router-dom";
import "./EduFooter.css";

const AdminFooter = () => {
  return (
    <footer className="admin-footer">
      {/* Top Welcome Title Section */}
      <div className="admin-footer__header">
        <h3 className="admin-footer__title">
          Educator & Administrator Control Panel
        </h3>
        <p className="admin-footer__description">
          Manage curriculum paths, track student spiritual progress analytics, review scriptural 
          study material submissions, and oversee the Rishi Chetna Vidyashram LMS ecosystem.
        </p>
      </div>

      <hr className="admin-footer__divider" />

      {/* Navigational Links Grid */}
      <div className="admin-footer__grid">
        <div className="admin-footer__section">
          <h4>Course Management</h4>
          <Link to="/admin/dashboard">Admin Home</Link>
          <Link to="/admin/courses/create">Create Course</Link>
          <Link to="/admin/courses/manage">Manage Content</Link>
          <Link to="/admin/categories">Edit Categories</Link>
        </div>

        <div className="admin-footer__section">
          <h4>User & Analytics</h4>
          <Link to="/admin/students">Student Directory</Link>
          <Link to="/admin/analytics">Progress Reports</Link>
          <Link to="/admin/announcements">Post Announcements</Link>
          <Link to="/admin/support-tickets">Help Requests</Link>
        </div>

        <div className="admin-footer__section">
          <h4>System Controls</h4>
          <Link to="/admin/settings">LMS Settings</Link>
          <Link to="/admin/logs">Audit Logs</Link>
          <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer">Dev Documentation</a>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="admin-footer__bottom">
        <p>© 2026 Rishi Chetna Vidyashram LMS • Admin Portal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default AdminFooter;