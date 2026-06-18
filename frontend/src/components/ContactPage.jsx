import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., API call)
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-container">
      {/* Contact Header */}
      <header className="contact-header">
        <h1>Connect With Us</h1>
        <p>Have questions about admissions, curriculum, or life at Rishi Chetna Vidyasharm? Reach out to us.</p>
      </header>

      <div className="contact-wrapper">
        {/* Contact Info Column */}
        <section className="contact-info-panel">
          <h2>Get in Touch</h2>
          <p className="panel-desc">
            We welcome you to visit our campus or get in touch with our administration office during operating hours.
          </p>

          <div className="info-items">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h3>Our Campus Location</h3>
                <p>Rishi Chetna Vidyasharm, Knowledge Valley, Education Hub, India</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h3>Phone & Mobile</h3>
                <p>+91 98765 43210<br />+91 12345 67890</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h3>Email Support</h3>
                <p>info@rishichetna.edu.in<br />admissions@rishichetna.edu.in</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🕒</span>
              <div>
                <h3>Office Hours</h3>
                <p>Monday – Saturday: 8:00 AM – 3:30 PM<br />Sunday: Closed</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Column */}
        <section className="contact-form-panel">
          <h2>Send a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help you?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Type your detailed message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;