import React from 'react';

const team = [
  { initials: 'SJ', name: 'Sarah Jenkins',   role: 'Lead Web Engineering Instructor' },
  { initials: 'MA', name: 'Marcus Aurelius',  role: 'Lead Product & UI/UX Designer' },
  { initials: 'AV', name: 'Dr. Alicia Vance', role: 'Director of Machine Learning' },
  { initials: 'KS', name: 'Kenji Sato',       role: 'Chief Cybersecurity Architect' },
];

export default function About() {
  return (
    <div className="page-container">

      <div className="about-grid">
        <div className="about-text">
          <div className="hero-label" style={{ marginBottom: '18px' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="12"/></svg>
            ABOUT E-LEARN
          </div>
          <h2>Our Mission</h2>
          <p>
            At E-Learn, we believe education should be accessible, high-quality,
            and deeply practical. We build industry-ready tracks to take students
            from absolute basics to working professionals.
          </p>
          <p>
            Whether you want to learn to code, launch a design career, understand
            data, or safeguard systems — our instructors are here to guide you
            every step of the way.
          </p>
        </div>

        {}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            width: '100%',
            maxWidth: 320,
            background: 'var(--accent)',
            borderRadius: 'var(--radius-lg)',
            padding: '40px 32px',
            color: '#e8f0e2',
          }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.6, marginBottom: '12px' }}>
              By the numbers
            </div>
            {[
              ['50+', 'Expert instructors'],
              ['120+', 'Practical courses'],
              ['15k+', 'Active students'],
              ['98%',  'Completion rate'],
            ].map(([num, label]) => (
              <div key={label} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                fontSize: '0.9rem',
              }}>
                <span style={{ opacity: 0.75 }}>{label}</span>
                <strong style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem' }}>{num}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-header" style={{ marginTop: '3.5rem' }}>
        <h2>Meet the visionaries</h2>
        <p>Our curriculum is developed by top creators and practitioners worldwide.</p>
      </div>

      <div className="team-grid">
        {team.map(({ initials, name, role }) => (
          <div className="team-member" key={name}>
            <div className="member-photo">{initials}</div>
            <h4>{name}</h4>
            <p>{role}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
