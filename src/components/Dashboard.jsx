import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import '../styles/Dashboard.css';
import { FaTachometerAlt, FaUsers, FaClipboardList, FaCog, FaSignOutAlt } from 'react-icons/fa';

const Dashboard = ({ user, onLogout }) => {
  const navLinks = {
    admin: [
      { to: '/admin/dashboard', icon: <FaTachometerAlt className="nav-icon" />, label: 'Dashboard' },
      { to: '/admin/employees', icon: <FaUsers className="nav-icon" />, label: 'Employees' },
      { to: '/admin/leaves', icon: <FaClipboardList className="nav-icon" />, label: 'Leave Applications' },
      { to: '/admin/settings', icon: <FaCog className="nav-icon" />, label: 'Settings' },
    ],
    employee: [
      { to: '/employee/dashboard', icon: <FaTachometerAlt className="nav-icon" />, label: 'Dashboard' },
      { to: '/employee/leaves', icon: <FaClipboardList className="nav-icon" />, label: 'My Leave' },
      { to: '/employee/profile', icon: <FaCog className="nav-icon" />, label: 'Profile' },
    ],
    hr: [
        { to: '/hr/overview', icon: <FaTachometerAlt className="nav-icon" />, label: 'Dashboard' },
        { to: '/hr/attendance', icon: <FaClipboardList className="nav-icon" />, label: 'Attendance' },
        { to: '/hr/leave-requests', icon: <FaClipboardList className="nav-icon" />, label: 'Leave Requests' },
        { to: '/hr/settings', icon: <FaCog className="nav-icon" />, label: 'Settings' },
      ],
  };

  const getNavLinks = () => {
    if (user.role === 'admin') return navLinks.admin;
    if (user.role === 'hr') return navLinks.hr;
    return navLinks.employee;
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>HRM Dashboard</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {getNavLinks().map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {link.icon}
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <button onClick={onLogout} className="logout-btn">
            <FaSignOutAlt className="nav-icon" />
            Logout
          </button>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
