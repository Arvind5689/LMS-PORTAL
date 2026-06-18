import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    review: "This LMS platform helped me learn web development easily. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Verma",
    review: "Great courses and amazing instructors. I improved my skills a lot.",
    rating: 4,
  },
  {
    id: 3,
    name: "Amit Singh",
    review: "The UI is very user-friendly and courses are well structured.",
    rating: 5,
  },
  {
    id: 4,
    name: "Neha Gupta",
    review: "Best platform for beginners and professionals both.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h1 className="testimonials-title">What Our Learners Say</h1>

      <div className="testimonials-container">
        {testimonials.map((item) => (
          <div key={item.id} className="testimonial-card">
            <h3>{item.name}</h3>
            <p className="review">"{item.review}"</p>

            <div className="rating">
              {"⭐".repeat(item.rating)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;