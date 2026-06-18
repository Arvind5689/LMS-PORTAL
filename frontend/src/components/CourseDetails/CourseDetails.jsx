import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCategoryBySlug } from "../../data/categoriesData";
import "./CourseDetails.css";

const CourseDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="course-not-found">
        <h2>Category not found</h2>
        <button onClick={() => navigate("/")} className="back-btn">
          ← Back to Categories
        </button>
      </div>
    );
  }

  return (
    <section className="course-details">
      {/* HERO */}
      <div
        className="course-hero"
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className="course-hero-overlay" />
        <div className="course-hero-content">
          <button className="back-link" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <span className="hero-icon">{category.icon}</span>
          <h1>{category.name}</h1>
          <p>{category.longDescription}</p>
          <div className="hero-meta">
            <span>📘 {category.courses}</span>
            <span>⭐ 4.8 Avg Rating</span>
            <span>👥 1M+ Students</span>
          </div>
        </div>
      </div>

      {/* COURSE LIST */}
      <div className="course-list-wrapper">
        <div className="course-list-header">
          <h2>Popular Courses in {category.name}</h2>
          <p>Hand-picked courses curated by industry experts</p>
        </div>

        <div className="course-grid">
          {category.courseList.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-card-top">
                <span className={`level-badge level-${course.level.toLowerCase()}`}>
                  {course.level}
                </span>
                <span className="course-rating">⭐ {course.rating}</span>
              </div>

              <h3>{course.title}</h3>
              <p className="instructor">👨‍🏫 {course.instructor}</p>

              <div className="course-meta">
                <span>⏱ {course.duration}</span>
                <span>👥 {course.students} students</span>
              </div>

              <div className="course-footer">
                <span className="price">{course.price}</span>
                <button className="enroll-btn">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseDetails;
