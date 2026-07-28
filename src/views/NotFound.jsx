import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-container notfound-container">
      <div className="notfound-title">404</div>
      <h2 className="notfound-subtitle">Page not found</h2>
      <p className="notfound-text">
        The resource you're looking for has been moved, deleted, or doesn't exist.
      </p>
      <Link to="/" className="btn btn-primary" style={{ padding: '11px 28px' }}>
        Return to Home
      </Link>
    </div>
  );
}
