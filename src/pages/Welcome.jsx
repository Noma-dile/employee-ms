import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Welcome.css';

const Welcome = () => {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1>Tano Digital Solutions</h1>
        <p>Employee Management System</p>
        <div className="login-options">
          <Link to="/admin-login" className="login-btn admin">Admin Login</Link>
          <Link to="/employee-login" className="login-btn employee">Employee Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
