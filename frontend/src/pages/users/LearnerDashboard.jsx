import React, { useMemo, useState } from 'react';
import './LearnerDashboard.css';

const USER = {
  name: 'Aarav Sharma',
  role: 'Frontend Learner',
  level: 'Intermediate',
  streak: '12 days',
};

const ENROLLED_COURSES = [
  {
    id: 1,
    title: 'Introduction to React',
    instructor: 'Aris Thorne',
    category: 'Development',
    progress: 72,
    nextLesson: 'Props and Reusable Components',
    lessonsLeft: 8,
  },
  {
    id: 2,
    title: 'Advanced UI/UX Design',
    instructor: 'Sarah Jenkins',
    category: 'Design',
    progress: 58,
    nextLesson: 'Wireframing and User Flow',
    lessonsLeft: 10,
  },
  {
    id: 3,
    title: 'Data Science with Python',
    instructor: 'Dr. Michael Mills',
    category: 'Data Science',
    progress: 35,
    nextLesson: 'NumPy Basics',
    lessonsLeft: 16,
  },
];

const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Submit React assignment',
    due: 'Today · 6:00 PM',
    priority: 'High',
    completed: false,
  },
  {
    id: 2,
    title: 'Complete UI quiz',
    due: 'Tomorrow · 11:00 AM',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 3,
    title: 'Watch Python lesson recording',
    due: '03 Jun · Flexible',
    priority: 'Low',
    completed: true,
  },
];

const ACHIEVEMENTS = [
  {
    id: 1,
    icon: '🏆',
    title: 'Course Finisher',
    text: 'Completed 5 courses successfully.',
  },
  {
    id: 2,
    icon: '🔥',
    title: 'Learning Streak',
    text: 'Studied for 12 days in a row.',
  },
  {
    id: 3,
    icon: '⭐',
    title: 'Top Performer',
    text: 'Scored above 90% in recent quizzes.',
  },
];

const NOTIFICATIONS = [
  {
    id: 1,
    title: 'New Announcement',
    message: 'Your mentor added new guidance for the React project.',
    type: 'info',
    time: '10 min ago',
  },
  {
    id: 2,
    title: 'Deadline Reminder',
    message: 'Your React assignment is due today.',
    type: 'alert',
    time: '1 hour ago',
  },
  {
    id: 3,
    title: 'Certificate Earned',
    message: 'You unlocked a new certificate in HTML & CSS Basics.',
    type: 'success',
    time: 'Yesterday',
  },
];

const QUICK_LINKS = [
  'My Profile',
  'Assignments',
  'Certificates',
  'Calendar',
  'Messages',
  'Help Center',
];

const ACTIVITY = [48, 62, 54, 74, 68, 82, 71];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function EduDashboard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const completedCourses = ENROLLED_COURSES.filter((course) => course.progress === 100).length;
  const totalProgress = useMemo(() => {
    return Math.round(
      ENROLLED_COURSES.reduce((sum, course) => sum + course.progress, 0) / ENROLLED_COURSES.length
    );
  }, []);

  const completedTasks = tasks.filter((task) => task.completed).length;

  const handleToggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to logout?');

    if (confirmed) {
      setIsLoggedOut(true);
    }
  };

  const handleLoginAgain = () => {
    setIsLoggedOut(false);
  };

  if (isLoggedOut) {
    return (
      <div className="logout-screen-wrapper">
        <div className="logout-screen-card">
          <div className="logout-screen-icon">👋</div>
          <p className="user-eyebrow">Session ended</p>
          <h1>You have been logged out</h1>
          <p className="logout-screen-text">
            Thank you for visiting your dashboard. Click below to login again.
          </p>
          <button className="user-btn user-btn-primary" onClick={handleLoginAgain}>
            Login Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      <aside className="user-sidebar">
        <div>
          <div className="user-brand">
            <div className="user-brand-logo">U</div>
            <div>
              <h2>Rishi Chetna Vidyashram</h2>
              <p>User Dashboard</p>
            </div>
          </div>

          <nav className="user-menu">
            <a href="#overview" className="user-menu-item active">Dashboard</a>
            <a href="#courses" className="user-menu-item">My Courses</a>
            <a href="#progress" className="user-menu-item">Progress</a>
            <a href="#tasks" className="user-menu-item">Tasks</a>
            <a href="#notifications" className="user-menu-item">Notifications</a>
            <a href="#settings" className="user-menu-item">Settings</a>
          </nav>
        </div>

        <div className="user-sidebar-footer">
          <div className="user-profile-card">
            <div className="user-avatar">AS</div>
            <div>
              <strong>{USER.name}</strong>
              <span>{USER.role}</span>
            </div>
          </div>

          <button className="user-btn user-btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="user-main">
        <header className="user-header" id="overview">
          <div>
            <p className="user-eyebrow">Welcome back</p>
            <h1>{USER.name}</h1>
            <p className="user-subtitle">
              Here is your learning dashboard with courses, progress tracking, tasks, achievements, and updates.
            </p>
          </div>

          <div className="user-header-actions">
            <input className="user-search" type="text" placeholder="Search courses or tasks" />
            <button className="user-btn user-btn-primary">Continue Learning</button>
          </div>
        </header>

        <section className="user-hero-card">
          <div>
            <p className="user-eyebrow">Learning summary</p>
            <h3>Keep going, you are making great progress</h3>
            <p className="user-muted-text">
              You are currently at <strong>{totalProgress}% average progress</strong> across your enrolled courses.
            </p>
          </div>
          <div className="user-hero-meta">
            <div>
              <span>Level</span>
              <strong>{USER.level}</strong>
            </div>
            <div>
              <span>Streak</span>
              <strong>{USER.streak}</strong>
            </div>
          </div>
        </section>

        <section className="user-stats-grid">
          <div className="user-stat-card">
            <span className="user-stat-icon">📘</span>
            <h3>Enrolled Courses</h3>
            <p>{ENROLLED_COURSES.length}</p>
          </div>

          <div className="user-stat-card">
            <span className="user-stat-icon">📈</span>
            <h3>Average Progress</h3>
            <p>{totalProgress}%</p>
          </div>

          <div className="user-stat-card">
            <span className="user-stat-icon">✅</span>
            <h3>Tasks Completed</h3>
            <p>{completedTasks}</p>
          </div>

          <div className="user-stat-card">
            <span className="user-stat-icon">🏅</span>
            <h3>Certificates</h3>
            <p>{completedCourses + 3}</p>
          </div>
        </section>

        <section className="user-layout-grid">
          <section className="user-panel user-panel-large" id="courses">
            <div className="user-panel-header">
              <div>
                <p className="user-eyebrow">Current enrolled course</p>
                <h2>My Courses</h2>
              </div>
              <button className="user-btn user-btn-secondary">View All</button>
            </div>

            <div className="user-course-list">
              {ENROLLED_COURSES.map((course) => (
                <div key={course.id} className="user-course-card">
                  <div className="user-course-top">
                    <div>
                      <h3>{course.title}</h3>
                      <p>{course.instructor}</p>
                    </div>
                    <span className="user-badge user-category-badge">{course.category}</span>
                  </div>

                  <div className="user-course-meta">
                    <span>{course.progress}% completed</span>
                    <span>{course.lessonsLeft} lessons left</span>
                  </div>

                  <div className="user-progress-bar">
                    <span style={{ width: `${course.progress}%` }} />
                  </div>

                  <div className="user-course-bottom">
                    <span>Next: {course.nextLesson}</span>
                    <button className="user-btn user-btn-primary small">Continue</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="user-side-column">
            <section className="user-panel" id="progress">
              <div className="user-panel-header compact">
                <div>
                  <p className="user-eyebrow">Progress tracking</p>
                  <h2>Weekly Activity</h2>
                </div>
              </div>

              <div className="user-chart">
                {ACTIVITY.map((value, index) => (
                  <div key={DAYS[index]} className="user-chart-item">
                    <div className="user-chart-track">
                      <span className="user-chart-fill" style={{ height: `${value}%` }} />
                    </div>
                    <label>{DAYS[index]}</label>
                  </div>
                ))}
              </div>
            </section>

            <section className="user-panel" id="tasks">
              <div className="user-panel-header compact">
                <div>
                  <p className="user-eyebrow">Action items and deadline</p>
                  <h2>To-Do List</h2>
                </div>
              </div>

              <div className="user-task-list">
                {tasks.map((task) => (
                  <label key={task.id} className={`user-task-item ${task.completed ? 'done' : ''}`}>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleTask(task.id)}
                    />
                    <div className="user-task-content">
                      <div className="user-task-top">
                        <strong>{task.title}</strong>
                        <span className={`user-badge user-priority-${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                      </div>
                      <p>{task.due}</p>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          </aside>
        </section>

        <section className="user-bottom-grid">
          <section className="user-panel">
            <div className="user-panel-header compact">
              <div>
                <p className="user-eyebrow">Performance achievement</p>
                <h2>Achievements</h2>
              </div>
            </div>

            <div className="user-achievement-list">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.id} className="user-achievement-card">
                  <div className="user-achievement-icon">{item.icon}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="user-panel" id="notifications">
            <div className="user-panel-header compact">
              <div>
                <p className="user-eyebrow">Notification announcements</p>
                <h2>Notifications</h2>
              </div>
            </div>

            <div className="user-notification-list">
              {NOTIFICATIONS.map((item) => (
                <div key={item.id} className={`user-notification user-notification-${item.type}`}>
                  <strong>{item.title}</strong>
                  <p>{item.message}</p>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="user-panel">
            <div className="user-panel-header compact">
              <div>
                <p className="user-eyebrow">Navigation and quick links</p>
                <h2>Quick Links</h2>
              </div>
            </div>

            <div className="user-quick-links">
              {QUICK_LINKS.map((link) => (
                <button key={link} className="user-quick-link">
                  {link}
                </button>
              ))}
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
