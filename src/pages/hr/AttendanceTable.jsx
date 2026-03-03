import React from 'react';
import '../../styles/AttendanceTable.css';

const AttendanceTable = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>No attendance data available.</p>;
  }

  return (
    <div className="table-container">
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Month</th>
            <th>Present</th>
            <th>Absent</th>
            <th>Leave</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.name}</td>
              <td>{row.present}</td>
              <td>{row.absent}</td>
              <td>{row.leave}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
