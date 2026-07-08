import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Master Your Skills, Shape Your Future</h1>
          <p>
            Join over 10,000+ professionals worldwide learning high-demand skills in programming, design, business, and technology from certified industry experts.
          </p>
          <div className="hero-buttons">
            <Link to="/courses" className="btn btn-primary">
              Browse Courses
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-glow"></div>
          <svg className="hero-svg" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Dynamic visual graphic element representing science/code learning */}
            <circle cx="250" cy="250" r="160" stroke="#6366f1" strokeWidth="4" strokeDasharray="10 15" opacity="0.6"/>
            <circle cx="250" cy="250" r="120" stroke="#d946ef" strokeWidth="2" strokeDasharray="5 5" opacity="0.4"/>
            <rect x="175" y="175" width="150" height="150" rx="20" fill="url(#grad)" stroke="#6366f1" strokeWidth="2" opacity="0.8"/>
            <circle cx="250" cy="250" r="40" fill="#0f172a" stroke="#d946ef" strokeWidth="4"/>
            <path d="M240 235l25 15-25 15z" fill="#d946ef"/>
            <defs>
              <linearGradient id="grad" x1="175" y1="175" x2="325" y2="325" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" stopOpacity="0.2"/>
                <stop offset="1" stopColor="#d946ef" stopOpacity="0.2"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      <section className="stats-container">
        <div className="stat-card">
          <div className="stat-num">50+</div>
          <div className="stat-label">Expert Instructors</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">120+</div>
          <div className="stat-label">Practical Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">15k+</div>
          <div className="stat-label">Active Enrolled Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">98%</div>
          <div className="stat-label">Course Completion Rate</div>
        </div>
      </section>

      <section className="section-header" style={{ marginTop: '5rem' }}>
        <h2>Start Learning Today</h2>
        <p>Choose from our top-rated, project-based curriculum path designed for real-world scenarios.</p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/courses" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
            Explore Our Curated Catalog
          </Link>
        </div>
      </section>
    </div>
  );
}
