import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "Who are the courses designed for?",
    answer: "Our courses are built for beginners through advanced professionals. Each course clearly states the prerequisite level so you can pick the right starting point."
  },
  {
    question: "Do I get a certificate after completion?",
    answer: "Yes! Every completed course earns you a verified digital certificate you can share directly on LinkedIn and your resume."
  },
  {
    question: "Can I learn at my own pace?",
    answer: "Absolutely. All course videos and materials are available on-demand. No fixed schedules — learn whenever and wherever suits you."
  },
  {
    question: "Is there a refund policy?",
    answer: "We offer a 30-day money-back guarantee on all paid courses, no questions asked."
  }
];

const features = [
  {
    title: "Self-paced learning",
    desc: "Access courses on your schedule. Pause, replay, and revisit material as many times as you need.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    title: "Student self-service",
    desc: "Review your enrolled courses, track progress, and manage bookmarks all from your personal classroom.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
      </svg>
    ),
  },
  {
    title: "Expert instructors",
    desc: "Learn from seasoned professionals actively working in their fields — real knowledge for real careers.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
];

export default function Home() {
  const [showFAQ, setShowFAQ] = useState(false);

  return (
    <div className="page-container">

      {}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-label">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="12"/></svg>
            E-LEARNING PLATFORM
          </div>
          <h1>Master your skills, shape your future.</h1>
          <p>
            Join 15,000+ professionals learning programming, design, and technology
            from certified industry experts — at your own pace.
          </p>
          <div className="hero-buttons">
            <Link to="/courses" className="btn btn-highlight">
              Browse Courses →
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Meet the team
            </Link>
          </div>
        </div>

        <div className="hero-side-card">
          <div className="hero-side-label">PLATFORM HIGHLIGHTS</div>
          <h3>Separate dashboards built for focused daily learning.</h3>
          <p>
            Track progress, manage bookmarks, and continue where you left off
            without losing context.
          </p>
        </div>
      </section>

      {}
      <div className="feature-row">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      {}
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
          <div className="stat-label">Active Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">98%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </section>

      {}
      <section className="section-header" style={{ marginTop: '3rem' }}>
        <h2>Start learning today</h2>
        <p>Choose from our top-rated, project-based curriculum designed for real-world scenarios.</p>
        <div style={{ marginTop: '1.5rem' }}>
          <Link to="/courses" className="btn btn-primary">
            Explore our catalog
          </Link>
        </div>
      </section>

      {}
      <section className="faq-section">
        <div className="faq-toggle-header">
          <h2>Frequently asked questions</h2>
          <button
            id="faq-toggle-btn"
            className="faq-toggle-btn"
            onClick={() => setShowFAQ(prev => !prev)}
          >
            {showFAQ ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m18 15-6-6-6 6"/></svg>
                Hide answers
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
                Show answers
              </>
            )}
          </button>
        </div>

        {showFAQ && (
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={index}>
                <div className="faq-question">Q: {faq.question}</div>
                <div className="faq-answer">{faq.answer}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
