import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const user = {
    name: "Tanmay Rongre",
    role: "Full-Stack Developer Path",
    joined: "July 2026",
    enrolledCourses: [
      {
        id: "full-stack-web-dev",
        title: "Full-Stack Web Development Boot Camp",
        progress: 75,
        lastActive: "2 hours ago"
      },
      {
        id: "ui-ux-design-mastery",
        title: "UI/UX Design Mastery Course",
        progress: 35,
        lastActive: "1 day ago"
      }
    ]
  };

  return (
    <div className="page-container">
      <div className="section-header" style={{ textAlign: 'left', marginBottom: '3rem' }}>
        <h2>Student Learning Dashboard</h2>
        <p>Track your academic achievements, lectures progress, and active bootcamps.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-sidebar">
          <div className="user-avatar">
            TR
          </div>
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.role}</div>
          
          <div className="user-stats">
            <div className="user-stat-row">
              <span style={{ color: 'var(--text-muted)' }}>Status:</span>
              <strong style={{ color: '#4ade80' }}>Active Student</strong>
            </div>
            <div className="user-stat-row">
              <span style={{ color: 'var(--text-muted)' }}>Joined:</span>
              <strong>{user.joined}</strong>
            </div>
            <div className="user-stat-row">
              <span style={{ color: 'var(--text-muted)' }}>Certificates:</span>
              <strong>0 Earned</strong>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>
            Your Active Courses ({user.enrolledCourses.length})
          </h2>

          <div className="enrolled-courses-list">
            {user.enrolledCourses.map((course) => (
              <div className="enrolled-course-item" key={course.id}>
                <div className="enrolled-info">
                  <h3 className="enrolled-title">{course.title}</h3>
                  <div className="progress-container">
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{course.progress}%</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                    Last accessed: {course.lastActive}
                  </span>
                </div>

                <div className="enrolled-action">
                  <Link to={`/courses/${course.id}`} className="btn btn-secondary">
                    Continue Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem', background: 'rgba(99, 102, 241, 0.05)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(99, 102, 241, 0.15)' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Looking for your next challenge?</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Unlock new career directions by browsing certified programs in Cybersecurity, Cloud Architectures, and Artificial Intelligence.
            </p>
            <Link to="/courses" className="btn btn-primary">
              Find More Courses
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
