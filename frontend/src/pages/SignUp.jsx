import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/client';

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    userName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    const { ok, data } = await register({
      userName: form.userName,
      email: form.email,
      phoneNumber: form.phoneNumber,
      password: form.password,
    });
    setLoading(false);
    if (ok) {
      navigate('/login');
      return;
    }
    setError(data?.message || 'Registration failed');
  };

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="logo">Secure Bank</Link>
      </header>
      <main className="auth-main">
        <div className="auth-card">
          <h1 className="auth-title">Sign Up</h1>
          <p className="auth-desc">Create your Secure Bank account</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <label className="label">User Name</label>
            <input
              type="text"
              name="userName"
              value={form.userName}
              onChange={handleChange}
              className="input"
              required
              autoComplete="username"
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="input"
              required
              autoComplete="email"
            />
            <label className="label">Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              className="input"
              required
              autoComplete="tel"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="input"
              required
              autoComplete="new-password"
            />
            <label className="label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              className="input"
              required
              autoComplete="new-password"
            />
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Creating account…' : 'Sign Up'}
            </button>
          </form>
          <p className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
