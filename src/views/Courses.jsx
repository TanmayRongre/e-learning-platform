import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || course.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...new Set(coursesData.map(c => c.category))];

  return (
    <div className="page-container">
      <div className="section-header">
        <h2>Professional Course Catalog</h2>
        <p>Browse courses on programming, design, analytics, cybersecurity, and more.</p>
      </div>

      <div className="search-filter-bar">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search courses, technologies, or instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div className="course-card" key={course.id}>
              <div className="course-image">
                <span className="course-badge">{course.category}</span>
                {/* SVG placeholder representation of course */}
                <svg viewBox="0 0 24 24" fill="none" stroke="url(#cardGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M7 8h10M7 12h10M7 16h6" />
                  <defs>
                    <linearGradient id="cardGrad" x1="0" y1="0" x2="24" y2="24">
                      <stop stopColor="#6366f1" />
                      <stop offset="1" stopColor="#d946ef" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="course-content">
                <div className="course-meta">
                  <span>{course.duration}</span>
                  <span>{course.lessons} Lessons</span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.desc}</p>
                <div className="course-footer">
                  <div className="course-instructor">
                    <div className="instructor-avatar">{course.avatarInitial}</div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{course.instructor}</span>
                  </div>
                  <div className="course-price">{course.price}</div>
                </div>
                <div style={{ marginTop: '1.25rem' }}>
                  <Link to={`/courses/${course.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                    View Course Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <h3>No courses found matching your query.</h3>
          <p style={{ marginTop: '0.5rem' }}>Try clearing the search or category filters.</p>
        </div>
      )}
    </div>
  );
}
