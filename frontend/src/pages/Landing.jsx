import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-container">
          <span className="logo">Secure Bank</span>
        </div>
      </header>
      <main className="landing-hero">
        <div className="landing-container hero-inner">
          <h1 className="hero-title">Hello, Welcome to Secure Bank 👋</h1>
          <p className="hero-subtitle">
            Your trusted partner for simple, secure banking. Open an account in minutes and manage your finances with confidence.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            <Link to="/login" className="btn btn-secondary">Login</Link>
          </div>
        </div>
      </main>
      <footer className="landing-footer">
        <div className="landing-container">
          <span>© Secure Bank. Banking made simple.</span>
        </div>
      </footer>
    </div>
  );
}
