import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import AdminLogin from './pages/AdminLogin';
import EmployeeLogin from './pages/EmployeeLogin';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import './App.css';

const App = () => {
  const [isAdminLoggedIn, setAdminLoggedIn] = useState(false);
  const [isEmployeeLoggedIn, setEmployeeLoggedIn] = useState(false);
  const [employeeData, setEmployeeData] = useState(null);
  const [attendance, setAttendance] = useState([
    { employee: 'John Doe', loginTime: new Date(), logoutTime: null },
    { employee: 'Jane Smith', loginTime: new Date(), logoutTime: new Date() },
  ]);

  const dummyLeaveApps = [
    { employee: 'Alice Johnson', reason: 'Vacation', status: 'Pending' },
    { employee: 'Bob Williams', reason: 'Sick Leave', status: 'Approved' },
  ];

  const handleAdminLogin = () => setAdminLoggedIn(true);
  const handleAdminLogout = () => setAdminLoggedIn(false);

  const handleEmployeeLogin = (data) => {
    setEmployeeLoggedIn(true);
    setEmployeeData(data);
  };
  const handleEmployeeLogout = () => {
    setEmployeeLoggedIn(false);
    setEmployeeData(null);
  };

  const handleClockIn = () => {
    setAttendance(prev => [
      ...prev,
      { employee: employeeData.name, loginTime: new Date(), logoutTime: null }
    ]);
  };

  const handleClockOut = () => {
    setAttendance(prev => 
      prev.map(rec => 
        (rec.employee === employeeData.name && rec.logoutTime === null) 
          ? { ...rec, logoutTime: new Date() } 
          : rec
      )
    );
  };

  const handleLeaveApply = (leaveData) => {
    console.log('Leave Applied', leaveData);
    // Here you would typically send the leave request to a server
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/admin-login" element={isAdminLoggedIn ? <Navigate to="/admin-dashboard" /> : <AdminLogin onLogin={handleAdminLogin} />} />
        <Route path="/employee-login" element={isEmployeeLoggedIn ? <Navigate to="/employee-dashboard" /> : <EmployeeLogin onLogin={handleEmployeeLogin} />} />
        <Route 
          path="/admin-dashboard/*" 
          element={
            isAdminLoggedIn 
              ? <AdminDashboard 
                  onLogout={handleAdminLogout} 
                  attendance={attendance} 
                  leaveApps={dummyLeaveApps} 
                /> 
              : <Navigate to="/admin-login" />
          } 
        />
        <Route 
          path="/employee-dashboard" 
          element={
            isEmployeeLoggedIn 
              ? <EmployeeDashboard 
                  onLogout={handleEmployeeLogout} 
                  employeeData={employeeData}
                  attendance={attendance}
                  onClockIn={handleClockIn}
                  onClockOut={handleClockOut}
                  onLeaveApply={handleLeaveApply}
                /> 
              : <Navigate to="/employee-login" />
          } 
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
