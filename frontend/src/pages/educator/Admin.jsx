import { useState, useEffect, useMemo } from 'react'
import './Admin.css'

const initialUsers = [
  { id: 1, name: 'Ananya Sharma', email: 'ananya@rishi.edu', role: 'Student', status: 'active', joinedAt: '2024-01-15', password: 'student123' },
  { id: 2, name: 'Dr. Rajesh Verma', email: 'rajesh@rishi.edu', role: 'Instructor', status: 'active', joinedAt: '2023-08-10', password: 'teach2024' },
  { id: 3, name: 'Priya Patel', email: 'priya@rishi.edu', role: 'Student', status: 'active', joinedAt: '2024-02-20', password: 'priya123' },
  { id: 4, name: 'Amit Kumar', email: 'amit@rishi.edu', role: 'Instructor', status: 'active', joinedAt: '2023-11-05', password: 'amit2024' },
  { id: 5, name: 'Sneha Gupta', email: 'sneha@rishi.edu', role: 'Student', status: 'banned', joinedAt: '2024-03-01', password: 'sneha123' },
  { id: 6, name: 'Admin User', email: 'admin@rishi.edu', role: 'Admin', status: 'active', joinedAt: '2023-01-01', password: 'admin123' },
]

const initialCourses = [
  {
    id: 1,
    title: 'Vedic Mathematics Foundations',
    description: 'Master ancient Indian calculation techniques for speed and accuracy.',
    instructorId: 2,
    status: 'published',
    createdAt: '2024-01-10',
    modules: [
      { id: 1, title: 'Introduction to Sutras', videoUrl: 'https://youtube.com/watch?v=abc1' },
      { id: 2, title: 'Multiplication Techniques', videoUrl: 'https://youtube.com/watch?v=abc2' },
    ]
  },
  {
    id: 2,
    title: 'Sanskrit for Beginners',
    description: 'Learn the sacred language of ancient scriptures.',
    instructorId: 4,
    status: 'published',
    createdAt: '2024-02-05',
    modules: [
      { id: 1, title: 'Devanagari Script', videoUrl: 'https://youtube.com/watch?v=def1' },
      { id: 2, title: 'Basic Grammar', videoUrl: 'https://youtube.com/watch?v=def2' },
    ]
  },
  {
    id: 3,
    title: 'Yoga Philosophy',
    description: 'Deep dive into Patanjali Yoga Sutras.',
    instructorId: 2,
    status: 'archived',
    createdAt: '2023-09-12',
    modules: [
      { id: 1, title: 'Eight Limbs of Yoga', videoUrl: 'https://youtube.com/watch?v=ghi1' },
    ]
  },
]

const initialEnrollments = [
  { id: 1, studentId: 1, courseId: 1, enrolledAt: '2024-01-20', expiresAt: '2025-01-20', status: 'active', progress: 65 },
  { id: 2, studentId: 1, courseId: 2, enrolledAt: '2024-02-10', expiresAt: '2025-02-10', status: 'active', progress: 30 },
  { id: 3, studentId: 3, courseId: 1, enrolledAt: '2024-03-01', expiresAt: '2024-09-01', status: 'expired', progress: 100 },
  { id: 4, studentId: 5, courseId: 2, enrolledAt: '2024-03-15', expiresAt: '2025-03-15', status: 'cancelled', progress: 10 },
]

function App() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('rcv_users')
    return saved ? JSON.parse(saved) : initialUsers
  })
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('rcv_courses')
    return saved ? JSON.parse(saved) : initialCourses
  })
  const [enrollments, setEnrollments] = useState(() => {
    const saved = localStorage.getItem('rcv_enrollments')
    return saved ? JSON.parse(saved) : initialEnrollments
  })

  // Admin is logged in by default (your own login handles auth)
  const [currentUser, setCurrentUser] = useState(() => {
    return users.find(u => u.role === 'Admin') || users[5]
  })
  
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [userFilter, setUserFilter] = useState('instructor') // Default to instructors
  const [courseFilter, setCourseFilter] = useState('all')
  const [enrollmentFilter, setEnrollmentFilter] = useState('all')

  const [showUserModal, setShowUserModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [showEnrollModal, setShowEnrollModal] = useState(false)
  const [editingEnrollment, setEditingEnrollment] = useState(null)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    localStorage.setItem('rcv_users', JSON.stringify(users))
  }, [users])
  useEffect(() => {
    localStorage.setItem('rcv_courses', JSON.stringify(courses))
  }, [courses])
  useEffect(() => {
    localStorage.setItem('rcv_enrollments', JSON.stringify(enrollments))
  }, [enrollments])

  // Keep currentUser in sync
  useEffect(() => {
    const updated = users.find(u => u.id === currentUser.id)
    if (updated) setCurrentUser(updated)
  }, [users])

  const handleUpdateProfile = (profileData) => {
    setUsers(users.map(u => u.id === currentUser.id ? { ...u, ...profileData } : u))
    setShowProfile(false)
  }

  const stats = useMemo(() => {
    const students = users.filter(u => u.role === 'Student').length
    const instructors = users.filter(u => u.role === 'Instructor').length
    const activeCourses = courses.filter(c => c.status === 'published').length
    const activeEnrollments = enrollments.filter(e => e.status === 'active').length
    return { students, instructors, activeCourses, activeEnrollments }
  }, [users, courses, enrollments])

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         u.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = userFilter === 'all' || u.role.toLowerCase() === userFilter || u.status === userFilter
    return matchesSearch && matchesFilter
  })

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = courseFilter === 'all' || c.status === courseFilter
    return matchesSearch && matchesFilter
  })

  const filteredEnrollments = enrollments.filter(e => {
    const student = users.find(u => u.id === e.studentId)
    const course = courses.find(c => c.id === e.courseId)
    const matchesSearch = student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course?.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = enrollmentFilter === 'all' || e.status === enrollmentFilter
    return matchesSearch && matchesFilter
  })

  const handleSaveUser = (userData) => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...userData } : u))
    } else {
      const newUser = {
        id: Math.max(...users.map(u => u.id), 0) + 1,
        ...userData,
        joinedAt: new Date().toISOString().split('T')[0],
        status: 'active'
      }
      setUsers([...users, newUser])
    }
    setShowUserModal(false)
    setEditingUser(null)
  }

  const handleDeleteUser = (id) => {
    if (confirm('Delete this user permanently?')) {
      setUsers(users.filter(u => u.id !== id))
      setEnrollments(enrollments.filter(e => e.studentId !== id))
    }
  }

  const handleToggleBan = (id) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, status: u.status === 'banned' ? 'active' : 'banned' } : u
    ))
  }

  const handleSaveCourse = (courseData) => {
    if (editingCourse) {
      setCourses(courses.map(c => c.id === editingCourse.id ? { ...c, ...courseData } : c))
    } else {
      const newCourse = {
        id: Math.max(...courses.map(c => c.id), 0) + 1,
        ...courseData,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'published'
      }
      setCourses([...courses, newCourse])
    }
    setShowCourseModal(false)
    setEditingCourse(null)
  }

  const handleArchiveCourse = (id) => {
    setCourses(courses.map(c => 
      c.id === id ? { ...c, status: c.status === 'archived' ? 'published' : 'archived' } : c
    ))
  }

  const handleDeleteCourse = (id) => {
    if (confirm('Archive and delete this course? Enrollments will be cancelled.')) {
      setCourses(courses.filter(c => c.id !== id))
      setEnrollments(enrollments.map(e => 
        e.courseId === id ? { ...e, status: 'cancelled' } : e
      ))
    }
  }

  const handleSaveEnrollment = (enrollData) => {
    if (editingEnrollment) {
      setEnrollments(enrollments.map(e => e.id === editingEnrollment.id ? { ...e, ...enrollData } : e))
    } else {
      const newEnroll = {
        id: Math.max(...enrollments.map(e => e.id), 0) + 1,
        ...enrollData,
        enrolledAt: new Date().toISOString().split('T')[0],
        progress: 0,
        status: 'active'
      }
      setEnrollments([...enrollments, newEnroll])
    }
    setShowEnrollModal(false)
    setEditingEnrollment(null)
  }

  const handleCancelEnrollment = (id) => {
    setEnrollments(enrollments.map(e => 
      e.id === id ? { ...e, status: 'cancelled' } : e
    ))
  }

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2)

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">RC</div>
          <div className="logo-text">
            <h1>Rishi Chetna</h1>
            <p>Vidyashram</p>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
            { id: 'users', label: 'Instructors', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
            { id: 'courses', label: 'Courses', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
            { id: 'enrollments', label: 'Enrollments', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
            { id: 'profile', label: 'My Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
          ].map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card" onClick={() => setShowProfile(true)} style={{cursor:'pointer'}}>
            <div className="user-avatar">{getInitials(currentUser.name)}</div>
            <div className="user-info">
              <div className="name">{currentUser.name}</div>
              <div className="role">{currentUser.role}</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <h2>
              {activeTab === 'dashboard' && `Welcome back, ${currentUser.name.split(' ')[0]}!`}
              {activeTab === 'users' && 'Instructor Management'}
              {activeTab === 'courses' && 'Course Management'}
              {activeTab === 'enrollments' && 'Enrollment Tracking'}
              {activeTab === 'profile' && 'My Profile'}
            </h2>
            <p>
              {activeTab === 'dashboard' && 'Monitor your vidyashram at a glance'}
              {activeTab === 'users' && 'Admin can manage instructors only'}
              {activeTab === 'courses' && 'Create and organize learning content'}
              {activeTab === 'enrollments' && 'Track student access and progress'}
              {activeTab === 'profile' && 'View and update your account details'}
            </p>
          </div>
          <div className="topbar-actions">
            <div className="search-box" style={{display: activeTab === 'profile' ? 'none' : 'block'}}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {activeTab === 'users' && (
              <button className="btn btn-primary" onClick={() => { setEditingUser({ role: 'Instructor' }); setShowUserModal(true) }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Instructor
              </button>
            )}
            {activeTab === 'courses' && (
              <button className="btn btn-primary" onClick={() => { setEditingCourse(null); setShowCourseModal(true) }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Course
              </button>
            )}
            {activeTab === 'enrollments' && (
              <button className="btn btn-primary" onClick={() => { setEditingEnrollment(null); setShowEnrollModal(true) }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Enroll Student
              </button>
            )}
          </div>
        </header>

        <div className="content">
          {activeTab === 'dashboard' && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-title">Total Students</div>
                    <div className="stat-icon brown">
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    </div>
                  </div>
                  <div className="stat-value">{stats.students}</div>
                  <div className="stat-change positive">12% this month</div>
                </div>
                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-title">Instructors</div>
                    <div className="stat-icon green">
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                  </div>
                  <div className="stat-value">{stats.instructors}</div>
                  <div className="stat-change positive">2 active</div>
                </div>
                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-title">Active Courses</div>
                    <div className="stat-icon blue">
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    </div>
                  </div>
                  <div className="stat-value">{stats.activeCourses}</div>
                  <div className="stat-change positive">All published</div>
                </div>
                <div className="stat-card">
                  <div className="stat-header">
                    <div className="stat-title">Active Enrollments</div>
                    <div className="stat-icon amber">
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                  </div>
                  <div className="stat-value">{stats.activeEnrollments}</div>
                  <div className="stat-change negative">3 expiring soon</div>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <div>
                    <h3>Recent Activity</h3>
                    <p>Latest enrollments and updates</p>
                  </div>
                </div>
                <div className="card-body">
                  <div className="table-container">
                    <table>
                      <thead>
                        <tr>
                          <th>Student</th>
                          <th>Course</th>
                          <th>Enrolled</th>
                          <th>Progress</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enrollments.slice(0,5).map(e => {
                          const student = users.find(u => u.id === e.studentId)
                          const course = courses.find(c => c.id === e.courseId)
                          return (
                            <tr key={e.id}>
                              <td>
                                <div className="user-cell">
                                  <div className="avatar">{getInitials(student?.name || '')}</div>
                                  <div className="info">
                                    <div className="name">{student?.name}</div>
                                  </div>
                                </div>
                              </td>
                              <td>{course?.title}</td>
                              <td>{new Date(e.enrolledAt).toLocaleDateString('en-IN')}</td>
                              <td>
                                <div style={{display:'flex', alignItems:'center', gap:8}}>
                                  <div style={{width:80, height:6, background:'#e2e8f0', borderRadius:3, overflow:'hidden'}}>
                                    <div style={{width:`${e.progress}%`, height:'100%', background:'var(--primary-brown)'}}></div>
                                  </div>
                                  <span style={{fontSize:12, color:'var(--text-muted)'}}>{e.progress}%</span>
                                </div>
                              </td>
                              <td><span className={`badge ${e.status}`}>{e.status}</span></td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'profile' && (
            <div style={{maxWidth:800, margin:'0 auto'}}>
              <div className="card">
                <div className="card-header">
                  <div>
                    <h3>Profile Information</h3>
                    <p>Admin account details</p>
                  </div>
                  <button className="btn btn-primary" onClick={() => setShowProfile(true)}>Edit Profile</button>
                </div>
                <div style={{padding:32}}>
                  <div style={{display:'flex', gap:24, alignItems:'flex-start', marginBottom:32}}>
                    <div style={{width:80, height:80, borderRadius:16, background:'var(--primary-brown)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, fontWeight:700}}>
                      {getInitials(currentUser.name)}
                    </div>
                    <div style={{flex:1}}>
                      <h2 style={{fontSize:24, marginBottom:4}}>{currentUser.name}</h2>
                      <p style={{color:'var(--text-muted)', marginBottom:12}}>{currentUser.email}</p>
                      <div style={{display:'flex', gap:8}}>
                        <span className={`badge ${currentUser.role.toLowerCase()}`}>{currentUser.role}</span>
                        <span className={`badge ${currentUser.status}`}>{currentUser.status}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:20}}>
                    <div style={{padding:20, background:'var(--bg-main)', borderRadius:12}}>
                      <div style={{fontSize:12, color:'var(--text-muted)', marginBottom:4, textTransform:'uppercase', letterSpacing:0.5}}>Member Since</div>
                      <div style={{fontSize:16, fontWeight:600}}>{new Date(currentUser.joinedAt).toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric' })}</div>
                    </div>
                    <div style={{padding:20, background:'var(--bg-main)', borderRadius:12}}>
                      <div style={{fontSize:12, color:'var(--text-muted)', marginBottom:4, textTransform:'uppercase', letterSpacing:0.5}}>Account ID</div>
                      <div style={{fontSize:16, fontWeight:600}}>#{currentUser.id.toString().padStart(4,'0')}</div>
                    </div>
                    <div style={{padding:20, background:'var(--bg-main)', borderRadius:12}}>
                      <div style={{fontSize:12, color:'var(--text-muted)', marginBottom:4, textTransform:'uppercase', letterSpacing:0.5}}>Access Level</div>
                      <div style={{fontSize:16, fontWeight:600}}>Full Admin</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="card">
              <div className="filters">
                <select className="filter-select" value={userFilter} onChange={e => setUserFilter(e.target.value)}>
                  <option value="instructor">Instructors Only</option>
                  <option value="all">All Users</option>
                  <option value="student">Students</option>
                  <option value="admin">Admins</option>
                  <option value="active">Active</option>
                  <option value="banned">Banned</option>
                </select>
              </div>
              <div className="card-body">
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Joined</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map(user => (
                        <tr key={user.id}>
                          <td>
                            <div className="user-cell">
                              <div className="avatar">{getInitials(user.name)}</div>
                              <div className="info">
                                <div className="name">{user.name}</div>
                                <div className="email">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td><span className={`badge ${user.role.toLowerCase()}`}>{user.role}</span></td>
                          <td><span className={`badge ${user.status}`}>{user.status}</span></td>
                          <td>{new Date(user.joinedAt).toLocaleDateString('en-IN')}</td>
                          <td>
                            <div className="actions">
                              <button className="action-btn" onClick={() => { setEditingUser(user); setShowUserModal(true) }} title="Edit">
                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                              </button>
                              <button className="action-btn" onClick={() => handleToggleBan(user.id)} title={user.status === 'banned' ? 'Unban' : 'Ban'}>
                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                              </button>
                              <button className="action-btn danger" onClick={() => handleDeleteUser(user.id)} title="Delete">
                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="card">
              <div className="filters">
                <select className="filter-select" value={courseFilter} onChange={e => setCourseFilter(e.target.value)}>
                  <option value="all">All Courses</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="courses-grid">
                {filteredCourses.map(course => {
                  const instructor = users.find(u => u.id === course.instructorId)
                  const enrollCount = enrollments.filter(e => e.courseId === course.id && e.status === 'active').length
                  return (
                    <div key={course.id} className="course-card">
                      <div className={`course-thumb ${course.status}`}>
                        <h4>{course.title}</h4>
                      </div>
                      <div className="course-body">
                        <p style={{fontSize:13, color:'var(--text-muted)', lineHeight:1.5, marginBottom:12}}>{course.description}</p>
                        <div style={{display:'flex', gap:8, marginBottom:12, flexWrap:'wrap'}}>
                          <span className={`badge ${course.status}`}>{course.status}</span>
                          <span style={{fontSize:12, color:'var(--text-muted)'}}>{course.modules.length} modules</span>
                        </div>
                        <div className="course-meta">
                          <div className="instructor">by {instructor?.name} • {enrollCount} students</div>
                          <div className="actions">
                            <button className="action-btn" onClick={() => { setEditingCourse(course); setShowCourseModal(true) }} title="Edit">
                              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </button>
                            <button className="action-btn" onClick={() => handleArchiveCourse(course.id)} title={course.status === 'archived' ? 'Publish' : 'Archive'}>
                              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" /></svg>
                            </button>
                            <button className="action-btn danger" onClick={() => handleDeleteCourse(course.id)} title="Delete">
                              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {activeTab === 'enrollments' && (
            <div className="card">
              <div className="filters">
                <select className="filter-select" value={enrollmentFilter} onChange={e => setEnrollmentFilter(e.target.value)}>
                  <option value="all">All Enrollments</option>
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="card-body">
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Course</th>
                        <th>Enrolled</th>
                        <th>Expires</th>
                        <th>Progress</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEnrollments.map(enrollment => {
                        const student = users.find(u => u.id === enrollment.studentId)
                        const course = courses.find(c => c.id === enrollment.courseId)
                        const isExpiringSoon = new Date(enrollment.expiresAt) < new Date(Date.now() + 30*24*60*60*1000)
                        return (
                          <tr key={enrollment.id}>
                            <td>
                              <div className="user-cell">
                                <div className="avatar">{getInitials(student?.name || '')}</div>
                                <div className="info">
                                  <div className="name">{student?.name}</div>
                                  <div className="email">{student?.email}</div>
                                </div>
                              </div>
                            </td>
                            <td>{course?.title}</td>
                            <td>{new Date(enrollment.enrolledAt).toLocaleDateString('en-IN')}</td>
                            <td>
                              <span style={{color: isExpiringSoon && enrollment.status==='active' ? 'var(--warning-amber)' : 'inherit'}}>
                                {new Date(enrollment.expiresAt).toLocaleDateString('en-IN')}
                              </span>
                            </td>
                            <td>
                              <div style={{display:'flex', alignItems:'center', gap:8}}>
                                <div style={{width:80, height:6, background:'#e2e8f0', borderRadius:3, overflow:'hidden'}}>
                                  <div style={{width:`${enrollment.progress}%`, height:'100%', background:'var(--success-green)'}}></div>
                                </div>
                                <span style={{fontSize:12}}>{enrollment.progress}%</span>
                              </div>
                            </td>
                            <td><span className={`badge ${enrollment.status}`}>{enrollment.status}</span></td>
                            <td>
                              <div className="actions">
                                <button className="action-btn" onClick={() => { setEditingEnrollment(enrollment); setShowEnrollModal(true) }} title="Edit">
                                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </button>
                                {enrollment.status === 'active' && (
                                  <button className="action-btn danger" onClick={() => handleCancelEnrollment(enrollment.id)} title="Cancel">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showUserModal && <UserModal user={editingUser} onSave={handleSaveUser} onClose={() => { setShowUserModal(false); setEditingUser(null) }} />}
      {showCourseModal && <CourseModal course={editingCourse} instructors={users.filter(u => u.role === 'Instructor' || u.role === 'Admin')} onSave={handleSaveCourse} onClose={() => { setShowCourseModal(false); setEditingCourse(null) }} />}
      {showEnrollModal && <EnrollmentModal enrollment={editingEnrollment} students={users.filter(u => u.role === 'Student')} courses={courses.filter(c => c.status === 'published')} onSave={handleSaveEnrollment} onClose={() => { setShowEnrollModal(false); setEditingEnrollment(null) }} />}
      {showProfile && <ProfileModal user={currentUser} onSave={handleUpdateProfile} onClose={() => setShowProfile(false)} />}
    </div>
  )
}

function ProfileModal({ user, onSave, onClose }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, password: user.password })
  const handleSubmit = (e) => { e.preventDefault(); onSave(form) }
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>My Profile</h3>
          <button className="modal-close" onClick={onClose}><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div style={{display:'flex', justifyContent:'center', marginBottom:24}}>
              <div style={{width:80, height:80, borderRadius:16, background:'var(--primary-brown)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, fontWeight:700}}>
                {user.name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)}
              </div>
            </div>
            <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="text" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} /></div>
            <div style={{padding:12, background:'var(--bg-main)', borderRadius:8, fontSize:12, color:'var(--text-muted)'}}><strong>Role:</strong> {user.role} • <strong>Joined:</strong> {new Date(user.joinedAt).toLocaleDateString('en-IN')}</div>
          </div>
          <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">Save Changes</button></div>
        </form>
      </div>
    </div>
  )
}

function UserModal({ user, onSave, onClose }) {
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', role: user?.role || 'Instructor', password: user?.password || '' })
  const handleSubmit = (e) => { e.preventDefault(); onSave(form) }
  return (<div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-header"><h3>{user?.id ?'Edit Instructor':'Add New Instructor'}</h3><button className="modal-close" onClick={onClose}><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg></button></div><form onSubmit={handleSubmit}><div className="modal-body"><div className="form-group"><label className="form-label">Full Name</label><input className="form-input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Dr. Rajesh Verma"/></div><div className="form-group"><label className="form-label">Email Address</label><input className="form-input" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="instructor@rishi.edu"/></div><div className="form-row"><div className="form-group"><label className="form-label">Role</label><select className="form-select" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Instructor</option><option>Admin</option></select></div><div className="form-group"><label className="form-label">{user?.id ?'New Password':'Password'}</label><input className="form-input" type="text" required={!user?.id} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••"/></div></div></div><div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">{user?.id ?'Update':'Create Instructor'}</button></div></form></div></div>)
}

function CourseModal({ course, instructors, onSave, onClose }) {
  const [form, setForm] = useState({ title: course?.title||'', description: course?.description||'', instructorId: course?.instructorId||instructors[0]?.id||'', modules: course?.modules||[{id:1,title:'',videoUrl:''}] })
  const updateModule=(i,f,v)=>{const m=[...form.modules];m[i]={...m[i],[f]:v};setForm({...form,modules:m})};const addModule=()=>setForm({...form,modules:[...form.modules,{id:Date.now(),title:'',videoUrl:''}]});const removeModule=i=>setForm({...form,modules:form.modules.filter((_,x)=>x!==i)});const handleSubmit=e=>{e.preventDefault();onSave({...form,instructorId:Number(form.instructorId)})}
  return (<div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()} style={{maxWidth:'640px'}}><div className="modal-header"><h3>{course?'Edit Course':'Create New Course'}</h3><button className="modal-close" onClick={onClose}><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg></button></div><form onSubmit={handleSubmit}><div className="modal-body"><div className="form-group"><label className="form-label">Course Title</label><input className="form-input" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Vedic Mathematics"/></div><div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Course overview..."/></div><div className="form-group"><label className="form-label">Instructor</label><select className="form-select" value={form.instructorId} onChange={e=>setForm({...form,instructorId:e.target.value})}>{instructors.map(i=><option key={i.id} value={i.id}>{i.name}</option>)}</select></div><div style={{marginTop:24}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}><label className="form-label" style={{margin:0}}>Modules & Video Links</label><button type="button" className="btn btn-secondary" style={{height:32,fontSize:13}} onClick={addModule}>+ Add Module</button></div>{form.modules.map((m,i)=>(<div key={m.id||i} style={{display:'grid',gridTemplateColumns:'1fr 1fr auto',gap:10,marginBottom:10,alignItems:'end'}}><input className="form-input" placeholder="Module title" value={m.title} onChange={e=>updateModule(i,'title',e.target.value)}/><input className="form-input" placeholder="Video URL" value={m.videoUrl} onChange={e=>updateModule(i,'videoUrl',e.target.value)}/><button type="button" className="action-btn danger" onClick={()=>removeModule(i)} style={{height:42,width:42}}><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button></div>))}</div></div><div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">{course?'Update Course':'Create Course'}</button></div></form></div></div>)
}

function EnrollmentModal({ enrollment, students, courses, onSave, onClose }) {
  const [form, setForm] = useState({ studentId: enrollment?.studentId||students[0]?.id||'', courseId: enrollment?.courseId||courses[0]?.id||'', expiresAt: enrollment?.expiresAt||new Date(Date.now()+365*24*60*60*1000).toISOString().split('T')[0], status: enrollment?.status||'active', progress: enrollment?.progress||0 })
  const handleSubmit=e=>{e.preventDefault();onSave({...form,studentId:Number(form.studentId),courseId:Number(form.courseId),progress:Number(form.progress)})}
  return (<div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-header"><h3>{enrollment?'Edit Enrollment':'Enroll Student'}</h3><button className="modal-close" onClick={onClose}><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg></button></div><form onSubmit={handleSubmit}><div className="modal-body"><div className="form-group"><label className="form-label">Student</label><select className="form-select" value={form.studentId} onChange={e=>setForm({...form,studentId:e.target.value})} disabled={!!enrollment}>{students.map(s=><option key={s.id} value={s.id}>{s.name} ({s.email})</option>)}</select></div><div className="form-group"><label className="form-label">Course</label><select className="form-select" value={form.courseId} onChange={e=>setForm({...form,courseId:e.target.value})} disabled={!!enrollment}>{courses.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></div><div className="form-row"><div className="form-group"><label className="form-label">Access Expires</label><input className="form-input" type="date" value={form.expiresAt} onChange={e=>setForm({...form,expiresAt:e.target.value})}/></div><div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="active">Active</option><option value="expired">Expired</option><option value="cancelled">Cancelled</option></select></div></div>{enrollment&&(<div className="form-group"><label className="form-label">Progress ({form.progress}%)</label><input className="form-input" type="range" min="0" max="100" value={form.progress} onChange={e=>setForm({...form,progress:e.target.value})}/></div>)}</div><div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">{enrollment?'Update':'Enroll Student'}</button></div></form></div></div>)
}

export default App