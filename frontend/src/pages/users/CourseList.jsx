import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./CourseList.css";

function CoursesPage() {

  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  /* =========================
     COURSES DATA
  ========================= */

  const coursesData = [

    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      students: 1250,
      duration: "48 Hours",
      level: "Beginner",
      category: "web",
      rating: 4.9,
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: 2,
      title: "Artificial Intelligence & Machine Learning",
      instructor: "Dr. Emily",
      students: 920,
      duration: "40 Hours",
      level: "Intermediate",
      category: "ai",
      rating: 4.8,
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: 3,
      title: "Java Full Stack Development",
      instructor: "Mike Ross",
      students: 870,
      duration: "52 Hours",
      level: "Advanced",
      category: "java",
      rating: 4.7,
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: 4,
      title: "Mobile App Development with Flutter",
      instructor: "Maria Silva",
      students: 650,
      duration: "36 Hours",
      level: "Intermediate",
      category: "mobile",
      rating: 4.8,
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: 5,
      title: "UI/UX Design with Figma",
      instructor: "Lisa Wang",
      students: 1400,
      duration: "30 Hours",
      level: "Beginner",
      category: "design",
      rating: 5.0,
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: 6,
      title: "Cyber Security & Ethical Hacking",
      instructor: "David Lee",
      students: 720,
      duration: "28 Hours",
      level: "Beginner",
      category: "security",
      rating: 4.9,
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    },

  ];

  /* =========================
     CATEGORY DATA
  ========================= */

  const categories = [
    { id: "all", name: "All Courses", icon: "🎓" },
    { id: "web", name: "Web Dev", icon: "🌐" },
    { id: "ai", name: "AI & ML", icon: "🤖" },
    { id: "java", name: "Java", icon: "☕" },
    { id: "mobile", name: "Mobile", icon: "📱" },
    { id: "design", name: "UI/UX", icon: "🎨" },
    { id: "security", name: "Security", icon: "🔒" },
  ];

  /* =========================
     LOAD COURSES
  ========================= */

  useEffect(() => {

    setTimeout(() => {

      setCourses(coursesData);
      setFilteredCourses(coursesData);

      setLoading(false);

    }, 1000);

  }, []);

  /* =========================
     FILTER COURSES
  ========================= */

  useEffect(() => {

    let updatedCourses = [...courses];

    if (selectedCategory !== "all") {
      updatedCourses = updatedCourses.filter(
        (course) => course.category === selectedCategory
      );
    }

    if (searchTerm) {
      updatedCourses = updatedCourses.filter(
        (course) =>
          course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.instructor
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCourses(updatedCourses);

  }, [searchTerm, selectedCategory, courses]);

  /* =========================
     ENROLL FUNCTION
  ========================= */

  const handleEnroll = (courseTitle) => {
    alert(`Successfully Enrolled in ${courseTitle}`);
  };

  /* =========================
     LOADING SCREEN
  ========================= */

  if (loading) {
    return (
      <div className="courses-loading">

        <div className="spinner"></div>

        <p>Loading Courses...</p>

      </div>
    );
  }

  return (
    <div className="courses-page">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="courses-hero">

        <div className="courses-container">

          <div className="hero-content">

            <h1>Explore Our Courses</h1>

            <p>
              Learn modern technologies and build your career with
              expert-led practical courses.
            </p>

            <div className="hero-stats">

              <div className="stat">
                <span className="stat-number">5K+</span>
                <span>Students</span>
              </div>

              <div className="stat">
                <span className="stat-number">40+</span>
                <span>Courses</span>
              </div>

              <div className="stat">
                <span className="stat-number">4.9⭐</span>
                <span>Rating</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          FILTERS SECTION
      ========================= */}

      <div className="courses-container">

        <section className="filters-section">

          <div className="filters">

            {/* SEARCH */}

            <input
              type="text"
              placeholder="Search courses..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* CATEGORY */}

            <select
              className="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >

              {categories.map((category) => (

                <option key={category.id} value={category.id}>
                  {category.name}
                </option>

              ))}

            </select>

          </div>

        </section>

        {/* =========================
            CATEGORY PILLS
        ========================= */}

        <section className="categories-section">

          <div className="categories-pills-row">

            {categories.map((category) => (

              <button
                key={category.id}
                className={`category-pill ${
                  selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >

                <span>{category.icon}</span>

                {category.name}

              </button>

            ))}

          </div>

        </section>

        {/* =========================
            COURSES GRID
        ========================= */}

        <section className="courses-grid-section">

          <div className="courses-grid">

            {filteredCourses.map((course) => (

              <div className="course-card" key={course.id}>

                {/* IMAGE */}

                <div className="course-thumbnail">

                  <img src={course.image} alt={course.title} />

                  <div className="course-level">
                    {course.level}
                  </div>

                </div>

                {/* CONTENT */}

                <div className="course-info">

                  <h3 className="course-title">
                    {course.title}
                  </h3>

                  {/* META */}

                  <div className="course-meta">

                    <div className="instructor">
                      👨‍🏫 {course.instructor}
                    </div>

                    <div className="rating">
                      ⭐ {course.rating}
                    </div>

                  </div>

                  {/* STATS */}

                  <div className="course-stats">

                    <span>{course.students}+ Students</span>

                    <span>•</span>

                    <span>{course.duration}</span>

                  </div>

                  {/* PRICE */}

                  <div className="course-price">

                    <span className="current-price">
                      {course.price}
                    </span>

                  </div>

                  {/* BUTTONS */}

                  <div className="course-actions">

                    <Link
                      to={`/course/${course.id}`}
                      className="details-btn"
                    >
                      View Details
                    </Link>

                    <button
                      className="enroll-btn"
                      onClick={() => handleEnroll(course.title)}
                    >
                      Enroll Now
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

    </div>
  );
}

export default CoursesPage;