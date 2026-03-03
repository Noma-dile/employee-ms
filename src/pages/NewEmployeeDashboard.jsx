import React, { useState } from 'react';
import '../styles/NewEmployeeDashboard.css';

const NewEmployeeDashboard = ({ onLogout, employeeData, onLeaveApply, onClockIn, onClockOut, attendance }) => {
    const [leaveDetails, setLeaveDetails] = useState({ dates: '', reason: '' });

    const handleLeaveChange = (e) => {
        setLeaveDetails({ ...leaveDetails, [e.target.name]: e.target.value });
    };

    const handleLeaveSubmit = (e) => {
        e.preventDefault();
        onLeaveApply(leaveDetails);
        setLeaveDetails({ dates: '', reason: '' });
    };

    // Find the last attendance record for the current user that hasn't been clocked out
    const lastAttendance = attendance
        .slice()
        .reverse()
        .find(att => att.employee === employeeData.name && att.logoutTime === null);

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Welcome, {employeeData.name}</h1>
                <button onClick={onLogout} className="logout-btn">Logout</button>
            </div>

            <div className="dashboard-widgets">
                {/* Clock-in/Clock-out Widget */}
                <div className="widget clock-in-out-widget">
                    <h2>Time Clock</h2>
                    {!lastAttendance ? (
                        <button onClick={onClockIn} className="clock-btn clock-in">Clock In</button>
                    ) : (
                        <button onClick={onClockOut} className="clock-btn clock-out">Clock Out</button>
                    )}
                    {lastAttendance && <p className="clock-in-time">Clocked in at: {new Date(lastAttendance.loginTime).toLocaleTimeString()}</p>}
                </div>

                {/* Leave Application Widget */}
                <div className="widget leave-application-widget">
                    <h2>Apply for Leave</h2>
                    <form onSubmit={handleLeaveSubmit}>
                        <input
                            type="text"
                            name="dates"
                            placeholder="Dates (e.g., 2024-07-25 to 2024-07-27)"
                            value={leaveDetails.dates}
                            onChange={handleLeaveChange}
                            required
                        />
                        <textarea
                            name="reason"
                            placeholder="Reason for leave"
                            value={leaveDetails.reason}
                            onChange={handleLeaveChange}
                            required
                        />
                        <button type="submit" className="submit-leave-btn">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default NewEmployeeDashboard;
