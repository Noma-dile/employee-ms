import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCog,
} from 'react-icons/fa';
import '../../styles/admin/Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Employee MS</h3>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link to="/admin-dashboard/" className={location.pathname === '/admin-dashboard/' ? 'active' : ''}>
              <FaTachometerAlt /> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/employees" className={location.pathname === '/admin-dashboard/employees' ? 'active' : ''}>
              <FaUsers /> Employees
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/departments" className={location.pathname === '/admin-dashboard/departments' ? 'active' : ''}>
              <FaBuilding /> Departments
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/leaves" className={location.pathname === '/admin-dashboard/leaves' ? 'active' : ''}>
              <FaCalendarAlt /> Leaves
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/salary" className={location.pathname === '/admin-dashboard/salary' ? 'active' : ''}>
              <FaMoneyBillWave /> Salary
            </Link>
          </li>
          <li>
            <Link to="/admin-dashboard/settings" className={location.pathname === '/admin-dashboard/settings' ? 'active' : ''}>
              <FaCog /> Setting
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
