import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Login.css';
import '../styles/EmployeeLogin.css';

const EmployeeLogin = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock user data - in a real app, this would come from a database
    const mockEmployeeData = {
      name: 'John Doe',
      email: 'employee@tano.com',
      position: 'Software Engineer',
    };

    if (email === mockEmployeeData.email && password === 'password') {
      onLogin(mockEmployeeData);
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="login-container employee-login-container">
      <div className="login-form">
        <h2>Employee Login</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>
        <div className="back-link">
          <Link to="/">Back to Welcome</Link>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLogin;
