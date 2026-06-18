import React from "react";
import { useNavigate } from "react-router-dom";
import "./PopularCourses.css";

// Note: files placed in /public are served from the site root,
// so reference them as "/images/..." (NOT "/public/images/...").
const courses = [
  {
    id: 1,
    title: "React for Beginners",
    instructor: "John Doe",
    rating: 4.8,
    students: 1240,
    price: 499,
    oldPrice: 1499,
    image: "/images/react.png",
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    instructor: "Jane Smith",
    rating: 4.9,
    students: 3120,
    price: 999,
    oldPrice: 2999,
    image: "/images/fullstack.png",
    tag: "Popular",
  },
  {
    id: 3,
    title: "Python Data Science",
    instructor: "Alex Kumar",
    rating: 4.7,
    students: 2050,
    price: 799,
    oldPrice: 2199,
    image: "/images/datascience.png",
    tag: "New",
  },
  {
    id: 4,
    title: "UI/UX Design Mastery",
    instructor: "Priya Sharma",
    rating: 4.6,
    students: 980,
    price: 599,
    oldPrice: 1799,
    image: "/images/uiux.png",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const PopularCourses = () => {
  const navigate = useNavigate();

  const handleEnroll = (course) => {
    // Send the user to the login page. After login, you can read this
    // "redirect" query param and take them straight to the course.
    navigate(`/login?redirect=/courses/${course.id}`);
  };

  return (
    <section className="popular">
      <div className="popular-header">
        <span className="popular-eyebrow">Learn from the best</span>
        <h1 className="popular-title">Popular Courses</h1>
        <p className="popular-subtitle">
          Hand-picked courses loved by thousands of learners.
        </p>
      </div>

      <div className="courses-container">
        {courses.map((course) => (
          <article key={course.id} className="course-card">
            <div className="course-media">
              <img
                src={course.image}
                alt={course.title}
                loading="lazy"
              />
              {course.tag && <span className="course-tag">{course.tag}</span>}
            </div>

            <div className="course-content">
              <h2 className="course-name">{course.title}</h2>

              <p className="instructor">
                <span className="instructor-avatar">
                  {course.instructor.charAt(0)}
                </span>
                {course.instructor}
              </p>

              <div className="course-meta">
                <span className="rating">★ {course.rating.toFixed(1)}</span>
                <span className="dot">•</span>
                <span className="students">
                  {course.students.toLocaleString("en-IN")} students
                </span>
              </div>

              <div className="course-footer">
                <div className="price-wrap">
                  <span className="price">{formatPrice(course.price)}</span>
                  {course.oldPrice && (
                    <span className="old-price">
                      {formatPrice(course.oldPrice)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="enroll-btn"
                  onClick={() => handleEnroll(course)}
                >
                  Enroll
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PopularCourses;
