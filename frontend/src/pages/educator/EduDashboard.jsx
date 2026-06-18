import React, { useState } from 'react';
import './EduDashboard.css';

// Mock Initial Data for LMS Courses
const INITIAL_COURSES = [
  { id: 1, title: 'Introduction to React', instructor: 'Aris Thorne', category: 'Development', students: 142, status: 'Active' },
  { id: 2, title: 'Advanced UI/UX Design', instructor: 'Sarah Jenkins', category: 'Design', students: 98, status: 'Active' },
  { id: 3, title: 'Data Science with Python', instructor: 'Dr. Michael Mills', category: 'Data Science', students: 215, status: 'Draft' },
  { id: 4, title: 'Product Management 101', instructor: 'Elena Rostova', category: 'Business', students: 64, status: 'Active' },
];

export default function EduDashboard() {
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCourse, setCurrentCourse] = useState({ id: null, title: '', instructor: '', category: '', students: 0, status: 'Active' });
  const [isEditing, setIsEditing] = useState(false);

  // Open modal for Creating new course
  const handleCreateOpen = () => {
    setCurrentCourse({ id: null, title: '', instructor: '', category: '', students: 0, status: 'Active' });
    setIsEditing(false);
    setIsModalOpen(true);
  };

  // Open modal for Updating existing course
  const handleEditOpen = (course) => {
    setCurrentCourse(course);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  // Handle Form Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentCourse({ ...currentCourse, [name]: value });
  };

  // Save or Update Course (Create & Update Operations)
  const handleSaveCourse = (e) => {
    e.preventDefault();
    if (isEditing) {
      setCourses(courses.map(c => c.id === currentCourse.id ? currentCourse : c));
    } else {
      const newCourse = { ...currentCourse, id: Date.now(), students: Number(currentCourse.students) || 0 };
      setCourses([...courses, newCourse]);
    }
    setIsModalOpen(false);
  };

  // Delete Operation
  const handleDeleteCourse = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  // Quick stats calculations
  const totalStudents = courses.reduce((acc, curr) => acc + curr.students, 0);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">EduPulse Admin</div>
        <nav className="sidebar-menu">
          <a href="#dashboard" className="menu-item active">Dashboard</a>
          <a href="#courses" className="menu-item">Courses</a>
          <a href="#students" className="menu-item">Students</a>
          <a href="#analytics" className="menu-item">Analytics</a>
          <a href="#settings" className="menu-item">Settings</a>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top Header */}
        <header className="main-header">
          <h1>Admin Management Dashboard</h1>
          <button className="btn btn-primary" onClick={handleCreateOpen}>+ Create New Course</button>
        </header>

        {/* KPI Stats Cards */}
        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total Courses</h3>
            <p className="stat-number">{courses.length}</p>
          </div>
          <div className="stat-card">
            <h3>Total Enrolled Students</h3>
            <p className="stat-number">{totalStudents.toLocaleString()}</p>
          </div>
          <div className="stat-card">
            <h3>Active Instructors</h3>
            <p className="stat-number">{new Set(courses.map(c => c.instructor)).size}</p>
          </div>
        </section>

        {/* Table / Read Operation */}
        <section className="table-container">
          <div className="table-header">
            <h2>Course Directory</h2>
          </div>
          <table className="crud-table">
            <thead>
              <tr>
                <th>Course Title</th>
                <th>Instructor</th>
                <th>Category</th>
                <th>Students</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.length > 0 ? (
                courses.map((course) => (
                  <tr key={course.id}>
                    <td className="font-semibold">{course.title}</td>
                    <td>{course.instructor}</td>
                    <td><span className="badge-category">{course.category}</span></td>
                    <td>{course.students}</td>
                    <td>
                      <span className={`status-badge ${course.status.toLowerCase()}`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button className="btn-action edit" onClick={() => handleEditOpen(course)}>Edit</button>
                      <button className="btn-action delete" onClick={() => handleDeleteCourse(course.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">No courses found. Create one to get started!</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>

      {/* CRUD Modal Form (Create / Update) */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{isEditing ? 'Edit Course Details' : 'Add New Course'}</h2>
            <form onSubmit={handleSaveCourse}>
              <div className="form-group">
                <label>Course Title</label>
                <input type="text" name="title" value={currentCourse.title} onChange={handleInputChange} required placeholder="e.g. Master UX Design" />
              </div>
              <div className="form-group">
                <label>Instructor Name</label>
                <input type="text" name="instructor" value={currentCourse.instructor} onChange={handleInputChange} required placeholder="e.g. Jane Doe" />
              </div>
              <div className="form-group-row">
                <div className="form-group">
                  <label>Category</label>
                  <input type="text" name="category" value={currentCourse.category} onChange={handleInputChange} required placeholder="e.g. Tech" />
                </div>
                <div className="form-group">
                  <label>Initial Students</label>
                  <input type="number" name="students" value={currentCourse.students} onChange={handleInputChange} min="0" disabled={isEditing} />
                </div>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={currentCourse.status} onChange={handleInputChange}>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{isEditing ? 'Save Changes' : 'Create Course'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
