import React from "react";
import "./Features.css";

const features = [
  {
    id: 1,
    title: "Course Management",
    desc: "Create, update and manage courses easily.",
  },
  {
    id: 2,
    title: "Video Learning",
    desc: "Watch high-quality video lectures anytime.",
  },
  {
    id: 3,
    title: "Progress Tracking",
    desc: "Track your learning progress with ease.",
  },
  {
    id: 4,
    title: "Quizzes & Tests",
    desc: "Test your knowledge with interactive quizzes.",
  },
  {
    id: 5,
    title: "Certification",
    desc: "Get certificates after course completion.",
  },
  {
    id: 6,
    title: "Discussion Forum",
    desc: "Ask questions and interact with instructors.",
  },
];

const Features = () => {
  return (
    <section className="features">
      <h1 className="features-title">LMS Features</h1>

      <div className="features-container">
        {features.map((item) => (
          <div key={item.id} className="feature-card">
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;