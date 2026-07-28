import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_BOOKMARK_COUNT = 0;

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

  
  const [bookmarks, setBookmarks] = useState(INITIAL_BOOKMARK_COUNT);

  
  const [showNote, setShowNote] = useState(true);

  
  const handleReset = () => {
    setBookmarks(INITIAL_BOOKMARK_COUNT);
    setShowNote(true);
  };

  return (
    <div className="page-container">

      <div className="dashboard-header-bar">
        <div className="section-header" style={{ textAlign: 'left', marginBottom: 0 }}>
          <h2>My Classroom</h2>
          <p>Track your progress, bookmarks, and active courses.</p>
        </div>
        <button id="reset-all-btn" className="btn-reset" onClick={handleReset}>
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          Reset All
        </button>
      </div>

      {}
      {showNote && (
        <div style={{
          background: 'var(--accent-light)',
          border: '1.5px solid var(--main-border)',
          borderRadius: 'var(--radius-md)',
          padding: '16px 20px',
          marginBottom: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--accent-text)', fontWeight: 500 }}>
            👋 Welcome back, <strong>{user.name}</strong>! You have {user.enrolledCourses.length} active courses.
          </p>
          <button
            id="dismiss-note-btn"
            onClick={() => setShowNote(false)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '1.3rem',
              lineHeight: 1,
              padding: '0 2px',
              flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>
      )}

      <div className="dashboard-grid">

        {}
        <div className="dashboard-sidebar">
          <div className="user-avatar">TR</div>
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.role}</div>

          <div className="user-stats">
            <div className="user-stat-row">
              <span>Status</span>
              <strong className="stat-active">Active</strong>
            </div>
            <div className="user-stat-row">
              <span>Joined</span>
              <strong>{user.joined}</strong>
            </div>
            <div className="user-stat-row">
              <span>Certificates</span>
              <strong>0 earned</strong>
            </div>
            <div className="user-stat-row">
              <span>Bookmarks</span>
              <strong>{bookmarks}</strong>
            </div>
          </div>
        </div>

        {}
        <div className="dashboard-content">

          {}
          <div className="counter-widget">
            <div>
              <div className="counter-label">
                📌 Saved Lessons
                <span>Bookmark lessons you want to revisit</span>
              </div>
            </div>
            <div className="counter-controls">
              <button
                id="bookmark-decrement-btn"
                className="counter-btn"
                onClick={() => setBookmarks(prev => Math.max(0, prev - 1))}
                disabled={bookmarks === 0}
                title="Remove bookmark"
              >
                −
              </button>
              <span className="counter-value">{bookmarks}</span>
              <button
                id="bookmark-increment-btn"
                className="counter-btn"
                onClick={() => setBookmarks(prev => prev + 1)}
                title="Add bookmark"
              >
                +
              </button>
            </div>
          </div>

          {}
          <h2>Your Active Courses ({user.enrolledCourses.length})</h2>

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
                      />
                    </div>
                    <span className="progress-text">{course.progress}%</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginTop: '6px' }}>
                    Last accessed: {course.lastActive}
                  </span>
                </div>
                <div className="enrolled-action">
                  <Link to={`/courses/${course.id}`} className="btn btn-secondary">
                    Continue →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {}
          <div style={{
            marginTop: '36px',
            background: 'var(--accent-light)',
            border: '1.5px solid var(--main-border)',
            borderRadius: 'var(--radius-md)',
            padding: '28px 32px'
          }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}>
              Looking for your next challenge?
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px', lineHeight: 1.6 }}>
              Explore certified programs in Cybersecurity, Cloud Architecture, and Artificial Intelligence.
            </p>
            <Link to="/courses" className="btn btn-primary">
              Find more courses
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
