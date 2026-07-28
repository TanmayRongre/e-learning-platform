import React from 'react';
import { NavLink, Link } from 'react-router-dom';


export default function Navbar({ isDark, toggleTheme }) {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6 6h10" />
          <path d="M6 10h10" />
        </svg>
        EduStream
      </Link>

      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/courses">Courses</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
      </ul>

      <div className="nav-actions">
        {}
        <button
          id="theme-toggle-btn"
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        <Link to="/dashboard" className="btn btn-secondary">
          My Classroom
        </Link>
      </div>
    </nav>
  );
}
