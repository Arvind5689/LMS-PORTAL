import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Rishi Chetna Vidyasharm</h1>
          <p>Nurturing Minds, Awakening Consciousness, and Shaping Futures.</p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="intro-grid">
          <div className="intro-text">
            <h2>Our Legacy & Philosophy</h2>
            <p>
              Founded with the vision of blending traditional values with modern scientific education, 
              <strong> Rishi Chetna Vidyasharm</strong> stands as a beacon of holistic learning. We believe 
              that education goes beyond textbooks; it is about awakening the inner consciousness 
              (*Chetna*) of every child.
            </p>
            <p>
              Our campus provides a serene, disciplined, and intellectually stimulating environment where 
              students are encouraged to question, explore, and excel in academics, sports, and the arts.
            </p>
          </div>
          <div className="intro-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80" 
              alt="School Campus" 
              className="intro-image"
            />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Mission & Vision Cards */}
      <section className="cards-section">
        <div className="cards-grid">
          <div className="info-card">
            <div className="card-icon mission-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide qualitative and value-based education that empowers students to become innovative thinkers, 
              responsible citizens, and compassionate leaders capable of navigating a globalized world.
            </p>
          </div>

          <div className="info-card">
            <div className="card-icon vision-icon">👁️</div>
            <h3>Our Vision</h3>
            <p>
              To evolve into a center of educational excellence where ancient wisdom ("Rishi Culture") meets modern 
              technological advancement, creating a balanced and progressive generation.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="pillars-section">
        <div className="pillars-container">
          <h2>Our Core Pillars</h2>
          <div className="pillars-grid">
            {[
              { title: 'Academic Rigor', desc: 'Fostering a culture of critical thinking and continuous intellectual growth.' },
              { title: 'Character Building', desc: 'Instilling core ethical values, empathy, respect, and self-discipline.' },
              { title: 'Holistic Growth', desc: 'Equal emphasis on co-curricular activities, sports, yoga, and mental wellness.' },
              { title: 'Rooted Innovation', desc: 'Encouraging modern tech skills while staying deeply rooted in cultural values.' }
            ].map((value, idx) => (
              <div key={idx} className="pillar-card">
                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Message from the Principal */}
      <section className="principal-section">
        <h2>From the Principal's Desk</h2>
        <blockquote className="principal-quote">
          "Education is not the filling of a vessel, but the lighting of a fire. At Rishi Chetna Vidyasharm, we aim to light that fire of curiosity and wisdom in every student who walks through our doors."
        </blockquote>
        <div className="principal-name">— Acharya Devrat Shastri</div>
        <div className="principal-title">Principal, Rishi Chetna Vidyasharm</div>
      </section>
    </div>
  );
};

export default About;