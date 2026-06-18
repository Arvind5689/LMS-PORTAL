import React, { useState } from 'react';

// Mock Data for the courses
const ENROLLED_COURSES = [
  { id: 1, title: 'Introduction to React', progress: 80, instructor: 'Jane Doe', category: 'Development' },
  { id: 2, title: 'Advanced JavaScript Concepts', progress: 45, instructor: 'John Smith', category: 'Development' },
  { id: 3, title: 'UI/UX Design Fundamentals', progress: 100, instructor: 'Alice Johnson', category: 'Design' },
  { id: 4, title: 'Introduction to Data Science', progress: 10, instructor: 'Bob Wilson', category: 'Data' },
];

export default function LMSDashboard() {
  const [courses, setCourses] = useState(ENROLLED_COURSES);
  const [filter, setFilter] = useState('All');

  // Calculate overall stats
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.progress === 100).length;
  const avgProgress = Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / totalCourses);

  // Filter logic
  const filteredCourses = filter === 'All' 
    ? courses 
    : courses.filter(c => c.category === filter);

  return (
    <div style={styles.dashboardContainer}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>EduStream</h2>
        <nav style={styles.navMenu}>
          <button style={{...styles.navItem, ...styles.activeNav}}>Dashboard</button>
          <button style={styles.navItem}>My Courses</button>
          <button style={styles.navItem}>Certificates</button>
          <button style={styles.navItem}>Settings</button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={styles.mainContent}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.welcomeText}>Welcome back, Student! 👋</h1>
            <p style={styles.subText}>Here is an overview of your learning progress.</p>
          </div>
        </header>

        {/* Stats Grid */}
        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3>{totalCourses}</h3>
            <p>Enrolled Courses</p>
          </div>
          <div style={styles.statCard}>
            <h3>{avgProgress}%</h3>
            <p>Average Progress</p>
          </div>
          <div style={styles.statCard}>
            <h3>{completedCourses}</h3>
            <p>Completed Courses</p>
          </div>
        </section>

        {/* Filter Controls */}
        <div style={styles.filterContainer}>
          <button onClick={() => setFilter('All')} style={filter === 'All' ? styles.activeFilter : styles.filterBtn}>All</button>
          <button onClick={() => setFilter('Development')} style={filter === 'Development' ? styles.activeFilter : styles.filterBtn}>Development</button>
          <button onClick={() => setFilter('Design')} style={filter === 'Design' ? styles.activeFilter : styles.filterBtn}>Design</button>
          <button onClick={() => setFilter('Data')} style={filter === 'Data' ? styles.activeFilter : styles.filterBtn}>Data</button>
        </div>

        {/* Course Cards List */}
        <section style={styles.courseGrid}>
          {filteredCourses.map(course => (
            <div key={course.id} style={styles.courseCard}>
              <span style={styles.categoryBadge}>{course.category}</span>
              <h3 style={styles.courseTitle}>{course.title}</h3>
              <p style={styles.instructor}>Instructor: {course.instructor}</p>
              
              {/* Progress Bar */}
              <div style={styles.progressContainer}>
                <div style={styles.progressBarBg}>
                  <div style={{ ...styles.progressBarFill, width: `${course.progress}%` }} />
                </div>
                <span style={styles.progressText}>{course.progress}% Complete</span>
              </div>

              <button style={styles.resumeBtn}>
                {course.progress === 100 ? 'Review Course' : 'Resume Learning'}
              </button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

// Basic CSS-in-JS Styles for Quick Implementation
const styles = {
  dashboardContainer: { display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9', color: '#333' },
  sidebar: { width: '240px', backgroundColor: '#1e293b', color: '#fff', padding: '20px' },
  logo: { fontSize: '24px', marginBottom: '40px', fontWeight: 'bold', color: '#38bdf8' },
  navMenu: { display: 'flex', flexDirection: 'column', gap: '10px' },
  navItem: { background: 'none', border: 'none', color: '#94a3b8', textAlign: 'left', padding: '12px', fontSize: '16px', cursor: 'pointer', borderRadius: '6px', transition: '0.2s' },
  activeNav: { backgroundColor: '#334155', color: '#fff' },
  mainContent: { flex: 1, padding: '40px', overflowY: 'auto' },
  header: { marginBottom: '30px' },
  welcomeText: { margin: 0, fontSize: '28px' },
  subText: { color: '#64748b', marginTop: '5px' },
  statsGrid: { display: 'flex', gap: '20px', marginBottom: '30px' },
  statCard: { flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', textAlign: 'center' },
  filterContainer: { display: 'flex', gap: '10px', marginBottom: '20px' },
  filterBtn: { padding: '8px 16px', border: '1px solid #cbd5e1', borderRadius: '20px', backgroundColor: '#fff', cursor: 'pointer' },
  activeFilter: { padding: '8px 16px', border: '1px solid #3b82f6', borderRadius: '20px', backgroundColor: '#3b82f6', color: '#fff', cursor: 'pointer' },
  courseGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' },
  courseCard: { backgroundColor: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'between' },
  categoryBadge: { alignSelf: 'flex-start', backgroundColor: '#e2e8f0', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', color: '#475569', marginBottom: '12px' },
  courseTitle: { margin: '0 0 8px 0', fontSize: '18px' },
  instructor: { color: '#64748b', fontSize: '14px', marginBottom: '20px' },
  progressContainer: { marginBottom: '20px' },
  progressBarBg: { width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden', marginBottom: '5px' },
  progressBarFill: { height: '100%', backgroundColor: '#10b981', transition: 'width 0.3s ease' },
  progressText: { fontSize: '12px', color: '#64748b' },
  resumeBtn: { width: '100%', padding: '10px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', marginTop: 'auto' }
};