import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api/client';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ userName: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { ok, data } = await login({
      userName: form.userName,
      password: form.password,
    });
    setLoading(false);
    if (ok) {
      navigate('/');
      return;
    }
    setError(data?.message || 'Login failed');
  };

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="logo">Secure Bank</Link>
      </header>
      <main className="auth-main">
        <div className="auth-card">
          <h1 className="auth-title">Login</h1>
          <p className="auth-desc">Sign in to your Secure Bank account</p>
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
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="input"
              required
              autoComplete="current-password"
            />
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Signing in…' : 'Login'}
            </button>
          </form>
          <p className="auth-footer">
            Don’t have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
