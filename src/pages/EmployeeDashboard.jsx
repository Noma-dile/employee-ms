import React, { useState, useMemo } from 'react';
import Modal from '../components/Modal';
import '../styles/EmployeeDashboard.css';

const EmployeeDashboard = ({ onLogout, employeeData, onLeaveApply, onClockIn, onClockOut, attendance }) => {
  const [isLeaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveStartDate, setLeaveStartDate] = useState('');
  const [leaveEndDate, setLeaveEndDate] = useState('');

  // Guard against rendering without employeeData
  if (!employeeData) {
    return null; 
  }

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    onLeaveApply({
      reason: leaveReason,
      dates: `${leaveStartDate} to ${leaveEndDate}`,
    });
    setLeaveReason('');
    setLeaveStartDate('');
    setLeaveEndDate('');
    setLeaveModalOpen(false);
  };

  const activeClockInRecord = useMemo(() => {
    return (attendance || [])
      .slice()
      .reverse()
      .find(record => record.employee === employeeData.name && record.logoutTime === null);
  }, [attendance, employeeData.name]);

  const lastClockOutRecord = useMemo(() => {
    return (attendance || [])
      .slice()
      .reverse()
      .find(record => record.employee === employeeData.name && record.logoutTime !== null);
  }, [attendance, employeeData.name]);

  const isClockedIn = !!activeClockInRecord;
  const clockInTime = activeClockInRecord ? new Date(activeClockInRecord.loginTime).toLocaleTimeString() : null;
  const lastClockOutTime = lastClockOutRecord ? new Date(lastClockOutRecord.logoutTime).toLocaleTimeString() : null;

  const handleLogout = () => {
    if (isClockedIn) {
      onClockOut();
    }
    onLogout();
  };

  return (
    <div className="employee-dashboard-container">
      <header className="dashboard-header">
        <h1>Employee Dashboard</h1>
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </header>
      <main className="dashboard-main">
        <div className="employee-details card">
          <h2>Employee Details</h2>
          <div className="detail-item">
            <span className="detail-label">Name</span>
            <span className="detail-value">{employeeData.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{employeeData.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Position</span>
            <span className="detail-value">{employeeData.position}</span>
          </div>
        </div>
        <div className="main-content">
          <div className="attendance-card card">
            <h2>Attendance</h2>
            {isClockedIn ? (
              <div className="clock-out-section">
                <p>You clocked in at:</p>
                <p className="clock-in-time">{clockInTime}</p>
                <button onClick={onClockOut} className="clock-out-btn">Clock Out</button>
              </div>
            ) : (
              <div className="clock-in-section">
                {lastClockOutTime ? (
                  <p>You last clocked out at: <span className="clock-out-time">{lastClockOutTime}</span></p>
                ) : (
                  <p>You are currently clocked out.</p>
                )}
                <button onClick={onClockIn} className="clock-in-btn">Clock In</button>
              </div>
            )}
          </div>
          <div className="card">
            <h2>Leave Management</h2>
            <button onClick={() => setLeaveModalOpen(true)} className="apply-leave-btn">Apply for Leave</button>
          </div>
        </div>
      </main>

      <Modal isOpen={isLeaveModalOpen} onClose={() => setLeaveModalOpen(false)}>
        <h2>Apply for Leave</h2>
        <form onSubmit={handleLeaveSubmit}>
          <div className="input-group">
            <label htmlFor="leave-start-date">Start Date</label>
            <input 
              type="date" 
              id="leave-start-date" 
              value={leaveStartDate}
              onChange={(e) => setLeaveStartDate(e.target.value)}
              required 
            />
          </div>
          <div className="input-group">
            <label htmlFor="leave-end-date">End Date</label>
            <input 
              type="date" 
              id="leave-end-date" 
              value={leaveEndDate}
              onChange={(e) => setLeaveEndDate(e.target.value)}
              required 
            />
          </div>
          <div className="input-group">
            <label htmlFor="leave-reason">Reason</label>
            <textarea
              id="leave-reason"
              value={leaveReason}
              onChange={(e) => setLeaveReason(e.target.value)}
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-button">Submit</button>
        </form>
      </Modal>
    </div>
  );
};

export default EmployeeDashboard;
