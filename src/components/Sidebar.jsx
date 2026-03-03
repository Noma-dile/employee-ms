import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/HRDashboard.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>HR Dashboard</h2>
      <ul>
        <li><NavLink to="/hr-dashboard/overview">Overview</NavLink></li>
        <li><NavLink to="/hr-dashboard/notifications">Notifications</NavLink></li>
        <li><NavLink to="/hr-dashboard/attendance">Attendance</NavLink></li>
        <li><NavLink to="/hr-dashboard/settings">Settings</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;
