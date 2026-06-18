import React from 'react';
import './BlogPage.css';

const BlogPage = () => {
  const featuredPost = {
    title: "Awakening Consciousness: The Role of Mindfulness in Modern Education",
    excerpt: "Discover how incorporating ancient mindfulness practices into contemporary school curriculums helps students build emotional resilience, improve focus, and reduce academic anxiety.",
    category: "Education",
    date: "May 15, 2026",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    author: "Acharya Devrat"
  };

  const blogPosts = [
    {
      id: 1,
      title: "Balancing Ancient Wisdom with Technological Advancements",
      excerpt: "How Rishi Chetna Vidyasharm integrates modern coding and science labs with traditional Vedic values.",
      category: "Philosophy",
      date: "May 10, 2026",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "The Importance of Sports and Yoga in Student Life",
      excerpt: "A deep dive into our daily physical wellness routines and how they build long-term discipline.",
      category: "Wellness",
      date: "May 03, 2026",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Nurturing Creativity Through Arts and Culture",
      excerpt: "Highlights from our recent annual cultural festival showcasing the brilliant artistic talents of our students.",
      category: "Events",
      date: "April 28, 2026",
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="blog-container">
      {/* Blog Header */}
      <header className="blog-header">
        <h1>Vidyasharm Chronicles</h1>
        <p>Insights, stories, and updates from the heart of Rishi Chetna.</p>
      </header>

      {/* Featured Post Section */}
      <section className="featured-section">
        <div className="featured-card">
          <div className="featured-image-wrapper">
            <img src={featuredPost.image} alt={featuredPost.title} className="featured-image" />
          </div>
          <div className="featured-content">
            <span className="post-category">{featuredPost.category}</span>
            <h2>{featuredPost.title}</h2>
            <p>{featuredPost.excerpt}</p>
            <div className="post-meta">
              <span className="post-author">By {featuredPost.author}</span>
              <span className="meta-divider">•</span>
              <span className="post-date">{featuredPost.date}</span>
            </div>
            <button className="read-more-btn">Read Article</button>
          </div>
        </div>
      </section>

      {/* Blog Feed Grid */}
      <main className="blog-feed-section">
        <h2 className="section-title">Recent Articles</h2>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="card-image-wrapper">
                <img src={post.image} alt={post.title} className="card-image" />
              </div>
              <div className="card-content">
                <span className="post-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="post-meta">
                  <span className="post-date">{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default BlogPage;