import React from "react";
import { useNavigate } from "react-router-dom";
import "./Categories.css";

const categories = [
  {
    id: 1,
    slug: "arts-humanities",
    name: "Arts & Humanities",
    description: "Literature, History, Fine Arts, Philosophy",
    courses: "120+ Courses",
    icon: "🎨",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    slug: "commerce-business",
    name: "Commerce & Business",
    description: "Accounting, Finance, Marketing, Economics",
    courses: "95+ Courses",
    icon: "📊",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    slug: "science",
    name: "Science",
    description: "Physics, Chemistry, Biology, Mathematics",
    courses: "150+ Courses",
    icon: "🔬",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    slug: "technology",
    name: "Technology",
    description: "Web Dev, AI, Data Science, Cloud",
    courses: "200+ Courses",
    icon: "💻",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    slug: "engineering",
    name: "Engineering",
    description: "Mechanical, Civil, Electrical, Robotics",
    courses: "110+ Courses",
    icon: "⚙️",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    slug: "medical-health",
    name: "Medical & Health",
    description: "Medicine, Nursing, Pharmacy, Nutrition",
    courses: "85+ Courses",
    icon: "🩺",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    slug: "design-creative",
    name: "Design & Creative",
    description: "UI/UX, Graphic, Animation, Photography",
    courses: "75+ Courses",
    icon: "🖌️",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    slug: "language-literature",
    name: "Language & Literature",
    description: "English, Spanish, French, Linguistics",
    courses: "60+ Courses",
    icon: "📚",
    image:
      "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
  },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleExplore = (slug) => {
    navigate(`/category/${slug}`);
  };

  return (
    <section className="categories">
      <div className="categories-header">
        <span className="categories-badge">Top Categories</span>
        <h1 className="title">Explore Our Course Categories</h1>
        <p className="subtitle">
          Discover a wide range of subjects from Arts to Technology — taught by
          industry experts to help you grow your skills and career.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((item) => (
          <div
            key={item.id}
            className="card"
            onClick={() => handleExplore(item.slug)}
          >
            <div className="card-image-wrapper">
              <img
                src={item.image}
                alt={item.name}
                className="card-image"
                loading="lazy"
              />
              <span className="card-icon">{item.icon}</span>
              <span className="card-badge">{item.courses}</span>
            </div>

            <div className="card-info-content">
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <button
                className="explore-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleExplore(item.slug);
                }}
              >
                Explore
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="categories-footer">
        <button
          className="view-all-btn"
          onClick={() => navigate("/categories")}
        >
          View All Categories
        </button>
      </div>
    </section>
  );
};

export default Categories;
