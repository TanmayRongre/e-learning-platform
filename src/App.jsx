import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './views/Home';
import Courses from './views/Courses';
import CourseDetails from './views/CourseDetails';
import About from './views/About';
import Dashboard from './views/Dashboard';
import NotFound from './views/NotFound';

function Sidebar({ isDark, toggleTheme }) {
  const navItems = [
    {
      to: '/dashboard',
      label: 'My Classroom',
      sub: 'Progress, bookmarks & courses',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      to: '/courses',
      label: 'Browse Courses',
      sub: 'All programs and catalogs',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M8 7h8M8 11h8M8 15h4" />
        </svg>
      ),
    },
    {
      to: '/about',
      label: 'About Us',
      sub: 'Our team and mission',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" /><path d="M20 21a8 8 0 1 0-16 0" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <aside className="sidebar">
        <Link to="/" className="sidebar-brand">
          <div className="sidebar-logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
              <path d="M8 7h8M8 11h5" />
            </svg>
          </div>
          <div>
            <div className="sidebar-brand-name">E-Learn</div>
            <div className="sidebar-brand-sub">Learning platform</div>
          </div>
        </Link>

        <button className="theme-pill" onClick={toggleTheme}>
          {isDark ? (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
              Light Mode
            </>
          ) : (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
              Dark Mode
            </>
          )}
        </button>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span className="sidebar-item-text">
                <span className="sidebar-item-label">{item.label}</span>
                <span className="sidebar-item-sub">{item.sub}</span>
              </span>
              <svg className="sidebar-item-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/courses" className="sidebar-cta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Start Learning
          </Link>
          <Link to="/about" className="sidebar-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" /><path d="M20 21a8 8 0 1 0-16 0" />
            </svg>
            View Instructors
          </Link>
        </div>
      </aside>
    </>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(false);

  
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="app-root">
      <Router>
        <Sidebar isDark={isDark} toggleTheme={() => setIsDark(p => !p)} />

        <div className="main-area">
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:id" element={<CourseDetails />} />
              <Route path="/about" element={<About />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <footer className="footer">
            <div className="footer-grid">
              <div className="footer-brand-col">
                <Link to="/" className="footer-logo">E-Learn</Link>
                <p>Premium interactive learning for the modern professional.</p>
              </div>
              <div className="footer-col">
                <h4>Explore</h4>
                <ul>
                  <li><Link to="/courses">Browse Courses</Link></li>
                  <li><Link to="/about">Our Instructors</Link></li>
                  <li><Link to="/dashboard">My Classroom</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Support</h4>
                <ul>
                  <li><a href="#">Help Center</a></li>
                  <li><a href="#">Terms of Service</a></li>
                  <li><a href="#">Privacy Policy</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Contact</h4>
                <ul>
                  <li><a href="#">support@e-learn.com</a></li>
                  <li><a href="#">+1 (555) 019-2834</a></li>
                  <li><a href="#">San Francisco, CA</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} E-Learn Inc. All rights reserved.</p>
              <p>Built with React Router</p>
            </div>
          </footer>
        </div>
      </Router>
    </div>
  );
}
