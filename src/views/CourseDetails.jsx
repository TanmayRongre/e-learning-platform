import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { coursesData } from '../data/coursesData';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === id);

  if (!course) {
    return (
      <div className="page-container notfound-container">
        <div className="notfound-title">—</div>
        <h2 className="notfound-subtitle">Course Not Found</h2>
        <p className="notfound-text">The course with ID "{id}" doesn't exist in our catalog.</p>
        <button className="btn btn-primary" onClick={() => navigate('/courses')}>
          Back to Catalog
        </button>
      </div>
    );
  }

  const handleEnroll = () => {
    alert(`Successfully enrolled in "${course.title}"! Redirecting to Dashboard...`);
    navigate('/dashboard');
  };

  return (
    <div className="page-container">
      <Link to="/courses" className="back-btn">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
        </svg>
        Back to catalog
      </Link>

      <div className="details-grid">
        <div className="details-main">
          <span
            className="course-badge"
            style={{ position: 'static', display: 'inline-block', marginBottom: '16px' }}
          >
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <div className="details-meta-bar">
            <span><strong>Duration:</strong> {course.duration}</span>
            <span><strong>Lessons:</strong> {course.lessons} lectures</span>
            <span><strong>Rating:</strong> ⭐ {course.rating}</span>
            <span><strong>Instructor:</strong> {course.instructor}</span>
          </div>

          <div className="details-desc-box">
            <h3>Course Overview</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{course.desc}</p>
            <p style={{ color: 'var(--text-secondary)', marginTop: '14px', lineHeight: 1.7 }}>
              This course includes full lifetime access on desktop and mobile, downloadable
              resources, assignments, projects, and a certificate of completion.
            </p>
          </div>

          <div className="details-desc-box">
            <h3>Syllabus</h3>
            <ul className="syllabus-list">
              {course.syllabus.map((item) => (
                <li className="syllabus-item" key={item.num}>
                  <div className="syllabus-left">
                    <span className="syllabus-num">{item.num}</span>
                    <span style={{ fontWeight: 500, fontSize: '0.92rem' }}>{item.title}</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Video</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="details-sidebar">
          <div className="sidebar-price">{course.price}</div>
          <button
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', justifyContent: 'center', marginBottom: '8px' }}
            onClick={handleEnroll}
          >
            Enroll in course
          </button>
          <Link
            to="/courses"
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Browse more
          </Link>

          <ul className="sidebar-features">
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/>
                <line x1="12" x2="12" y1="3" y2="15"/>
              </svg>
              Downloadable resources
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="12" x="2" y="6" rx="2"/><path d="M12 12h.01"/>
              </svg>
              Desktop & mobile access
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
              Certificate on completion
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
