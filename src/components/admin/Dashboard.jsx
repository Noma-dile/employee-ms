import React from 'react';
import {
  FaUsers,
  FaBuilding,
  FaMoneyBillWave,
} from 'react-icons/fa';
import '../../styles/admin/Dashboard.css';

const Dashboard = ({ attendance }) => {

  return (
    <div className="dashboard-container">
      <h2>Dashboard Overview</h2>
      <div className="dashboard-cards">
        <div className="card">
          <div className="card-icon a">
            <FaUsers />
          </div>
          <div className="card-info">
            <span>Total Employees</span>
            <h3>1</h3>
          </div>
        </div>
        <div className="card">
          <div className="card-icon b">
            <FaBuilding />
          </div>
          <div className="card-info">
            <span>Total Departments</span>
            <h3>1</h3>
          </div>
        </div>
        <div className="card">
          <div className="card-icon c">
            <FaMoneyBillWave />
          </div>
          <div className="card-info">
            <span>Monthly Pay</span>
            <h3>$5000</h3>
          </div>
        </div>
      </div>

      <h2>Attendance</h2>
      <div className="attendance-table-container card">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Login Time</th>
              <th>Logout Time</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record, index) => (
              <tr key={index}>
                <td>{record.employee}</td>
                <td>{record.loginTime ? new Date(record.loginTime).toLocaleString() : 'N/A'}</td>
                <td>{record.logoutTime ? new Date(record.logoutTime).toLocaleString() : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
