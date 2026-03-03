import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import EmployeeLogin from './pages/EmployeeLogin';
import EmployeeDashboard from './pages/EmployeeDashboard';
import HRDashboard from './pages/HRDashboard';
import './App.css';

const App = () => {
  const [isEmployeeLoggedIn, setEmployeeLoggedIn] = useState(false);
  const [isHrUser, setIsHrUser] = useState(false);
  const [employeeData, setEmployeeData] = useState(null);
  const [hrAccessGroup, setHrAccessGroup] = useState([
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'HR' },
  ]);
  const [attendance, setAttendance] = useState([
    { employee: 'john.doe@example.com', loginTime: new Date(), logoutTime: null },
    { employee: 'jane.smith@example.com', loginTime: new Date(), logoutTime: new Date() },
  ]);

  const [leaveApps, setLeaveApps] = useState([
    { id: 1, employee: 'alice.j@example.com', reason: 'Vacation', status: 'Pending' },
    { id: 2, employee: 'bob.w@example.com', reason: 'Sick Leave', status: 'Approved' },
  ]);

  const handleEmployeeLogin = (data) => {
    setEmployeeLoggedIn(true);
    setEmployeeData(data);
    if (data.role === 'HR') {
      const isAuthorized = hrAccessGroup.some(user => user.email === data.email);
      setIsHrUser(isAuthorized);
    }
  };

  const handleEmployeeLogout = () => {
    setEmployeeLoggedIn(false);
    setEmployeeData(null);
    setIsHrUser(false);
  };

  const handleClockIn = () => {
    setAttendance(prev => [
      ...prev,
      { employee: employeeData.email, loginTime: new Date(), logoutTime: null }
    ]);
  };

  const handleClockOut = () => {
    setAttendance(prev => 
      prev.map(rec => 
        (rec.employee === employeeData.email && rec.logoutTime === null) 
          ? { ...rec, logoutTime: new Date() } 
          : rec
      )
    );
  };

  const handleLeaveApply = (leaveData) => {
    console.log('Leave Applied', leaveData);
  };

  const handleLeaveAction = (id, status) => {
    setLeaveApps(prev => 
      prev.map(app => (app.id === id ? { ...app, status } : app))
    );
  };

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route 
          path="/employee-login" 
          element={
            isEmployeeLoggedIn ? (
              isHrUser ? (
                <Navigate to="/hr-dashboard/overview" />
              ) : (
                <Navigate to="/employee-dashboard" />
              )
            ) : (
              <EmployeeLogin onLogin={handleEmployeeLogin} />
            )
          }
        />
        <Route 
          path="/employee-dashboard/*" 
          element={
            isEmployeeLoggedIn && !isHrUser ? (
              <EmployeeDashboard 
                onLogout={handleEmployeeLogout} 
                employeeData={employeeData}
                attendance={attendance}
                onClockIn={handleClockIn}
                onClockOut={handleClockOut}
                onLeaveApply={handleLeaveApply}
                leaveApps={leaveApps}
              /> 
            ) : (
              <Navigate to="/employee-login" />
            )
          } 
        />
        <Route 
          path="/hr-dashboard/*" 
          element={
            isEmployeeLoggedIn && isHrUser ? (
              <HRDashboard 
                onLogout={handleEmployeeLogout} 
                leaveApps={leaveApps}
                handleLeaveAction={handleLeaveAction}
                attendance={attendance}
              />
            ) : (
              <Navigate to="/employee-login" />
            )
          } 
        />
      </Routes>
    </div>
  );
};

export default App;
