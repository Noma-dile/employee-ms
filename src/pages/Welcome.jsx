import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Welcome.css';
import backgroundImage from '../assets/background.jpg';

const Welcome = () => {
  return (
    <div 
      className="welcome-container"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="welcome-content">
        <h1>Welcome to the Tano Digital Solutions Employee Management System</h1>
        <p>Please log in to continue</p>
        <div className="login-options">
          <Link to="/admin-login" className="login-btn admin">Admin Login</Link>
          <Link to="/employee-login" className="login-btn employee">Employee Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
