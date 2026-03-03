import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/EmployeeSidebar.css';

const EmployeeSidebar = () => {
  return (
    <div className="employee-sidebar">
      <h3>Employee Menu</h3>
      <nav>
        <ul>
          <li>
            <NavLink to="/employee-dashboard/home">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/employee-dashboard/notifications">Notifications</NavLink>
          </li>
          <li>
            <NavLink to="/employee-dashboard/settings">Settings</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default EmployeeSidebar;
