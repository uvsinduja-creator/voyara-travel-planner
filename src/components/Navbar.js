import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  
  // Get logged in user data
  const currentUserId = localStorage.getItem('voyara_current_user');
  const users = JSON.parse(localStorage.getItem('voyara_users') || '[]');
  const currentUser = users.find(u => u.id === currentUserId);

  const handleLogout = () => {
    localStorage.removeItem('voyara_current_user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Voyara</Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        {/* Only show these links if logged in */}
        {currentUser && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/planner">Trip Planner</Link></li>
            <li><Link to="/budget">Budget</Link></li>
          </>
        )}
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="auth">
        {currentUser ? (
          <div className="user-nav-box">
            <span className="welcome-msg">Hi, <strong>{currentUser.name.split(' ')[0]}</strong></span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        ) : (
          <>
            <Link to="/login"><button className="btn-l">Log In</button></Link>
            <Link to="/signup"><button className="btn-s">Sign Up</button></Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;