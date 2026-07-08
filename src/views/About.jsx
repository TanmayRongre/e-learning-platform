import React from 'react';

export default function About() {
  return (
    <div className="page-container">
      <div className="section-header">
        <h2>About EduStream</h2>
        <p>Empowering minds with world-class curriculum designed by leading experts.</p>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            At EduStream, we believe that education should be accessible, high-quality, and deeply practical. We build industry-ready tracks to take students from absolute basics to working professionals.
          </p>
          <p>
            Whether you want to learn to code, launch a design career, understand raw data patterns, or safeguard systems with security operations, our resources and instructors are here to guide you every step of the way.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg width="100%" max-width="350px" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="20" width="160" height="160" rx="30" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="2"/>
            <path d="M60 140l40-50 40 50" stroke="var(--primary)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="100" cy="70" r="15" fill="var(--accent)"/>
          </svg>
        </div>
      </div>

      <div className="section-header" style={{ marginTop: '4rem' }}>
        <h2>Meet the Visionaries</h2>
        <p>Our curriculum is developed and facilitated by top creators worldwide.</p>
      </div>

      <div className="team-grid">
        <div className="team-member">
          <div className="member-photo">SJ</div>
          <h4 style={{ fontWeight: 700 }}>Sarah Jenkins</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Lead Web Engineering Instructor</p>
        </div>
        <div className="team-member">
          <div className="member-photo">MA</div>
          <h4 style={{ fontWeight: 700 }}>Marcus Aurelius</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Lead Product & UI/UX Designer</p>
        </div>
        <div className="team-member">
          <div className="member-photo">AV</div>
          <h4 style={{ fontWeight: 700 }}>Dr. Alicia Vance</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Director of Machine Learning</p>
        </div>
        <div className="team-member">
          <div className="member-photo">KS</div>
          <h4 style={{ fontWeight: 700 }}>Kenji Sato</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Chief Cybersecurity Architect</p>
        </div>
      </div>
    </div>
  );
}
