import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';


const CATEGORY_META = {
  'programming':   { label: 'Development',   bg: '#eef5ee', text: '#2a5930' },
  'design':        { label: 'Design',         bg: '#fdf3df', text: '#7a4a10' },
  'data-science':  { label: 'Data Science',   bg: '#edf0ff', text: '#3a3a9a' },
  'javascript':    { label: 'Development',    bg: '#eef5ee', text: '#2a5930' },
  'python':        { label: 'Development',    bg: '#eef5ee', text: '#2a5930' },
  'machine-learning':{ label: 'Data Science', bg: '#edf0ff', text: '#3a3a9a' },
  'cybersecurity': { label: 'Cybersecurity',  bg: '#fdeaea', text: '#8a2020' },
  'web-development':{ label: 'Development',   bg: '#eef5ee', text: '#2a5930' },
  'default':       { label: 'General',        bg: '#f0f4ff', text: '#334' },
};


function getMeta(subjects = []) {
  const lower = subjects.map(s => s.toLowerCase().replace(/\s+/g, '-'));
  for (const key of Object.keys(CATEGORY_META)) {
    if (lower.some(s => s.includes(key))) return CATEGORY_META[key];
  }
  return CATEGORY_META['default'];
}


function initials(title = '') {
  return title.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('');
}


function SkeletonCard() {
  return (
    <div className="course-card" style={{ overflow: 'hidden' }}>
      <div
        style={{
          height: 140,
          background: 'linear-gradient(90deg, var(--main-border) 25%, var(--main-bg) 50%, var(--main-border) 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.4s infinite',
        }}
      />
      <div className="course-content" style={{ gap: 10 }}>
        {[80, 55, 95, 60].map((w, i) => (
          <div
            key={i}
            style={{
              height: 12, width: `${w}%`, borderRadius: 6,
              background: 'linear-gradient(90deg, var(--main-border) 25%, var(--main-bg) 50%, var(--main-border) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.4s infinite',
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}


export default function Courses() {
  const [courses, setCourses]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [searchTerm, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [fetchKey, setFetchKey] = useState(0); 

  
  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        'https://openlibrary.org/search.json',
        {
          params: {
            q:      'programming web development data science',
            fields: 'key,title,author_name,subject,first_publish_year,edition_count,cover_i',
            limit:  20,
          },
        }
      );

      const docs = response.data?.docs ?? [];

      const mapped = docs.map((doc, idx) => {
        const meta      = getMeta(doc.subject ?? []);
        const yearLabel = doc.first_publish_year
          ? `Since ${doc.first_publish_year}`
          : 'Timeless';
        const editions  = doc.edition_count ?? 1;
        const author    = doc.author_name?.[0] ?? 'Open Library';

        const coverUrl = doc.cover_i
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
          : null;

        return {
          id:          idx + 1,
          key:         doc.key,
          title:       doc.title,
          instructor:  author,
          avatarInit:  initials(author),
          category:    meta.label,
          bg:          meta.bg,
          color:       meta.text,
          duration:    yearLabel,
          lessons:     editions,
          desc:        (doc.subject ?? []).slice(0, 3).join(' · ') || 'A comprehensive study resource.',
          price:       'Free',
          coverUrl,
        };
      });

      setCourses(mapped);
    } catch (err) {
      setError(
        err.response
          ? `Server error ${err.response.status}: ${err.response.statusText}`
          : err.message === 'Network Error'
          ? 'Network error — check your internet connection.'
          : `Something went wrong: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  }, [fetchKey]); 

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  
  const categories  = ['All', ...new Set(courses.map(c => c.category))];
  const filtered    = courses.filter(c => {
    const q = searchTerm.toLowerCase();
    const matchQ = c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    const matchC = category === 'All' || c.category === category;
    return matchQ && matchC;
  });

  
  const catIcon = {
    Development: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    Design:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
    'Data Science': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    Cybersecurity: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    General: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h8M8 11h8M8 15h4"/></svg>,
  };

  
  return (
    <>
      {}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .refresh-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--main-border);
          background: var(--main-bg-card);
          color: var(--text-secondary);
          font-family: var(--sans);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition);
        }
        .refresh-btn:hover:not(:disabled) {
          background: var(--accent-light);
          border-color: var(--accent-text);
          color: var(--accent-text);
        }
        .refresh-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .refresh-btn svg {
          transition: transform 0.6s ease;
        }
        .refresh-btn:not(:disabled):hover svg {
          transform: rotate(180deg);
        }
        .course-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .course-card:hover .course-cover-img {
          transform: scale(1.04);
        }
        .cover-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%);
          pointer-events: none;
        }
        .cover-badge-wrap {
          position: absolute;
          top: 10px;
          left: 10px;
        }
        .api-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 99px;
          background: var(--accent-light);
          color: var(--accent-text);
          letter-spacing: 0.03em;
          border: 1px solid rgba(42,89,48,0.12);
        }
        .error-box {
          margin: 40px auto;
          max-width: 480px;
          padding: 28px 32px;
          border-radius: var(--radius-md);
          background: var(--main-bg-card);
          border: 1.5px solid #fca5a5;
          text-align: center;
          box-shadow: var(--shadow-sm);
        }
        .error-box h3 { color: var(--danger); margin-bottom: 8px; }
        .error-box p  { font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 18px; }
        .results-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .loading-overlay {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 40px 0 20px;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .spinner {
          width: 36px; height: 36px;
          border: 3px solid var(--main-border);
          border-top-color: var(--accent-text);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}
      </style>

      <div className="page-container">
        {}
        <div className="section-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
            <h2 style={{ marginBottom: 0 }}>Course Catalog</h2>
            <span className="api-badge">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
              Live · Open Library API
            </span>
          </div>
          <p>Real-time resources fetched from Open Library — programming, design, data science &amp; more.</p>
        </div>

        {}
        <div className="search-filter-bar" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div className="search-input-wrapper" style={{ flex: 1, minWidth: 200 }}>
            <input
              id="course-search"
              type="text"
              className="search-input"
              placeholder="Search courses, topics, or instructors..."
              value={searchTerm}
              onChange={e => setSearch(e.target.value)}
              disabled={loading}
            />
          </div>

          <select
            id="course-category"
            className="filter-select"
            value={category}
            onChange={e => setCategory(e.target.value)}
            disabled={loading}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {}
          <button
            id="refresh-btn"
            className="refresh-btn"
            onClick={() => setFetchKey(k => k + 1)}
            disabled={loading}
            title="Fetch latest data"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10"/>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
            {loading ? 'Fetching…' : 'Refresh'}
          </button>
        </div>

        {}
        {loading && (
          <>
            <div className="loading-overlay">
              <div className="spinner" />
              <span>Fetching courses from Open Library…</span>
            </div>
            <div className="courses-grid">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          </>
        )}

        {}
        {!loading && error && (
          <div className="error-box">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#c4442c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 10 }}>
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><circle cx="12" cy="16" r=".5" fill="#c4442c"/>
            </svg>
            <h3>Failed to Load Courses</h3>
            <p>{error}</p>
            <button
              className="btn btn-primary"
              onClick={() => setFetchKey(k => k + 1)}
            >
              Try Again
            </button>
          </div>
        )}

        {}
        {!loading && !error && (
          <>
            <div className="results-meta">
              <span>Showing <strong>{filtered.length}</strong> of <strong>{courses.length}</strong> courses</span>
              {searchTerm && <span>· filtered by "<em>{searchTerm}</em>"</span>}
            </div>

            {filtered.length > 0 ? (
              <div className="courses-grid">
                {filtered.map(course => (
                  <div className="course-card" key={course.key + course.id}>
                    {}
                    <div
                      className="course-image"
                      style={{
                        background: course.bg,
                        position: 'relative',
                        overflow: 'hidden',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {course.coverUrl ? (
                        <>
                          <img
                            src={course.coverUrl}
                            alt={course.title}
                            className="course-cover-img"
                            loading="lazy"
                            onError={e => {
                              
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextSibling.style.display = 'none';
                              e.currentTarget.parentElement.style.padding = '';
                              e.currentTarget.parentElement.appendChild(
                                Object.assign(document.createElement('div'), {
                                  className: 'course-image-fallback',
                                  innerHTML: `<span class="course-badge" style="background:${course.color};color:#fff">${course.category}</span><div style="width:56px;height:56px;color:${course.color};opacity:0.45">${(catIcon[course.category] ?? catIcon['General']).props ? '' : ''}</div>`,
                                })
                              );
                            }}
                          />
                          <div className="cover-overlay" />
                          <div className="cover-badge-wrap">
                            <span
                              className="course-badge"
                              style={{ background: course.color, color: '#fff', position: 'static' }}
                            >
                              {course.category}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <span
                            className="course-badge"
                            style={{ background: course.color, color: '#fff' }}
                          >
                            {course.category}
                          </span>
                          <div style={{ width: 56, height: 56, color: course.color, opacity: 0.45 }}>
                            {catIcon[course.category] ?? catIcon['General']}
                          </div>
                        </>
                      )}
                    </div>

                    {}
                    <div className="course-content">
                      <div className="course-meta">
                        <span>{course.duration}</span>
                        <span>{course.lessons} Edition{course.lessons !== 1 ? 's' : ''}</span>
                      </div>

                      <h3 className="course-title">{course.title}</h3>
                      <p className="course-desc">{course.desc}</p>

                      <div className="course-footer">
                        <div className="course-instructor">
                          <div className="instructor-avatar">{course.avatarInit}</div>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                            {course.instructor}
                          </span>
                        </div>
                        <div className="course-price">{course.price}</div>
                      </div>

                      <a
                        id={`course-link-${course.id}`}
                        href={`https://openlibrary.org${course.key}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                        style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}
                      >
                        View on Open Library
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>No courses found.</h3>
                <p style={{ fontSize: '0.88rem' }}>Try a different keyword or clear your filters.</p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
