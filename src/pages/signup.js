import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', pwd: '', cpwd: '' });
  const [err, setErr] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    setErr('');

    if (!form.name || !form.email || !form.pwd) {
      setErr('All fields required');
      return;
    }
    if (form.pwd !== form.cpwd) {
      setErr('Passwords do not match');
      return;
    }
    if (form.pwd.length < 6) {
      setErr('Password must be 6+ characters');
      return;
    }

    const users = JSON.parse(localStorage.getItem('voyara_users') || '[]');
    if (users.find(u => u.email === form.email)) {
      setErr('Email already registered');
      return;
    }

    const userId = Date.now().toString();
    const user = { id: userId, name: form.name, email: form.email, pwd: form.pwd, phone: '', city: '', country: '', created: new Date().toISOString() };
    users.push(user);
    localStorage.setItem('voyara_users', JSON.stringify(users));
    localStorage.setItem('voyara_current_user', userId);
    
    alert('Account created successfully!');
    navigate('/dashboard');
  };

  const centerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', width: '100%', backgroundColor: '#ffffff' };

  return (
    <div style={centerStyle}>
      <div className="signup-card">
        <h1 className="auth-title">Join Voyara</h1>
        <p className="auth-subtitle">Create your account and start exploring</p>
        {err && <p className="error">{err}</p>}
        
        <form onSubmit={handleSignup}>
          <div className="auth-form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your full name" className="auth-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="auth-form-group">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" className="auth-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="auth-form-group">
            <label>Password</label>
            <input type="password" placeholder="Min 6 characters" className="auth-input" value={form.pwd} onChange={(e) => setForm({ ...form, pwd: e.target.value })} required />
          </div>
          <div className="auth-form-group">
            <label>Confirm Password</label>
            <input type="password" placeholder="........" className="auth-input" value={form.cpwd} onChange={(e) => setForm({ ...form, cpwd: e.target.value })} required />
          </div>
          <button type="submit" className="signup-submit-btn">Create Account</button>
        </form>
        
        <p className="auth-footer">Already have an account? <Link to="/login" className="auth-link">Log In</Link></p>
      </div>
    </div>
  );
};

export default Signup;