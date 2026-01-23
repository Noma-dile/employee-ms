import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import Header from '../components/admin/Header';
import Dashboard from '../components/admin/Dashboard';
import Employees from '../components/admin/Employees';
import Departments from '../components/admin/Departments';
import Leaves from '../components/admin/Leaves';
import Salary from '../components/admin/Salary';
import Settings from '../components/admin/Settings';
import '../styles/AdminDashboard.css';

const AdminDashboard = ({ onLogout, attendance, leaveApps }) => {
  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Header onLogout={onLogout} />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard attendance={attendance} />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/leaves" element={<Leaves leaveApps={leaveApps} />} />
            <Route path="/salary" element={<Salary />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
