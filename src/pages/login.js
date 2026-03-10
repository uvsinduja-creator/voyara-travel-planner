import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', pwd: '' });
  const [err, setErr] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setErr('');

    if (!form.email || !form.pwd) {
      setErr('Email and password required');
      return;
    }

    const users = JSON.parse(localStorage.getItem('voyara_users') || '[]');
    const user = users.find(u => u.email === form.email && u.pwd === form.pwd);

    if (!user) {
      setErr('Invalid email or password');
      return;
    }

    localStorage.setItem('voyara_current_user', user.id);
    alert('Login successful!');
    navigate('/dashboard');
  };

  const centerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '85vh', width: '100%' };

  return (
    <div style={centerStyle}>
      <div className="login-card">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Log in to continue planning your trips</p>
        {err && <p className="error">{err}</p>}
        
        <form onSubmit={handleLogin}>
          <div className="auth-form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" className="auth-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>

          <div className="auth-form-group">
            <label>Password</label>
            <input type="password" placeholder="........" className="auth-input" value={form.pwd} onChange={(e) => setForm({ ...form, pwd: e.target.value })} required />
          </div>

          <button type="submit" className="login-submit-btn">Log In</button>
        </form>
        
        <p className="auth-footer">Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link></p>
      </div>
    </div>
  );
};

export default Login;