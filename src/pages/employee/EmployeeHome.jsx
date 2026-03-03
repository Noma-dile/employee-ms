import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import '../../styles/EmployeeDashboard.css';

const EmployeeHome = () => {
  return (
    <div className="employee-dashboard">
      <div className="sidebar">
        <h2>Employee Menu</h2>
        <ul>
          <li><Link to="/employee/home">Home</Link></li>
          <li><Link to="/employee/notifications">Notifications</Link></li>
          <li><Link to="/employee/settings">Settings</Link></li>
        </ul>
      </div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default EmployeeHome;
