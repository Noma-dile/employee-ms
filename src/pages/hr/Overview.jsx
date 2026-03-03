import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import '../../styles/HRDashboard.css';

const HROverview = () => {
  return (
    <div className="hr-dashboard">
      <div className="sidebar">
        <h2>HR Menu</h2>
        <ul>
          <li><Link to="/hr/dashboard">Dashboard</Link></li>
          <li><Link to="/hr/attendance">Attendance</Link></li>
          <li><Link to="/hr/leave-requests">Leave Requests</Link></li>
          <li><Link to="/hr/settings">Settings</Link></li>
        </ul>
      </div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default HROverview;
