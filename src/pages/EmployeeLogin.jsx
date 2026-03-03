import React from 'react';

const EmployeeLogin = ({ onLogin }) => {
  const handleLogin = () => {
    // In a real app, you'd have a form and authentication logic
    // For now, we'll just simulate a successful login
    onLogin({ role: 'employee' });
  };

  return (
    <div>
      <h1>Employee Login</h1>
      <button onClick={handleLogin}>Log In</button>
    </div>
  );
};

export default EmployeeLogin;
