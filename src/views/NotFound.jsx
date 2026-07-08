import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-container notfound-container">
      <div className="notfound-title">404</div>
      <h2 className="notfound-subtitle">Page Not Found</h2>
      <p className="notfound-text">
        The resource you are looking for has been moved, deleted, or does not exist.
      </p>
      <Link to="/" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
        Return to Home Page
      </Link>
    </div>
  );
}
