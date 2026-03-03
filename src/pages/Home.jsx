import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Welcome.css';

const Home = ({ onAdminLogin }) => {
  return (
    <div className="welcome-container">
      <section className="hero-section">
        <h1>Welcome to the Employee Management System</h1>
        <p>Your one-stop solution for managing employee information, attendance, and leave requests.</p>
      </section>

      <section className="features-section">
        <div className="feature-card">
          <h3>Employee Management</h3>
          <p>Easily manage all employee information in one place.</p>
        </div>
        <div className="feature-card">
          <h3>Attendance Tracking</h3>
          <p>Track employee attendance with our simple clock-in/clock-out system.</p>
        </div>
        <div className="feature-card">
          <h3>Leave Requests</h3>
          <p>Manage employee leave requests efficiently.</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to get started?</h2>
        <div className="navigation-links">
            <Link to="/login" className="cta-button">Employee Login</Link>
            <button onClick={onAdminLogin} className="cta-button">Admin Login</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
