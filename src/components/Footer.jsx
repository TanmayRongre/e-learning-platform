import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            EduStream
          </Link>
          <p>
            Premium interactive learning experience designed to expand your knowledge and level up your career.
          </p>
        </div>
        
        <div className="footer-col">
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link to="/courses">Browse Courses</Link></li>
            <li><Link to="/about">Success Stories</Link></li>
            <li><Link to="/about">Our Instructors</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul className="footer-links">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-links">
            <li><a href="#">support@edustream.com</a></li>
            <li><a href="#">+1 (555) 019-2834</a></li>
            <li><a href="#">San Francisco, CA</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} EduStream Inc. All rights reserved.</p>
        <p>Built with ❤️ using React Router</p>
      </div>
    </footer>
  );
}
