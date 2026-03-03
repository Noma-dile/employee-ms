import React from 'react';

const Attendance = () => {
  // Dummy data for attendance
  const attendanceData = [
    { id: 1, name: 'John Doe', date: '2024-07-29', status: 'Present' },
    { id: 2, name: 'Jane Smith', date: '2024-07-29', status: 'Absent' },
    { id: 3, name: 'Peter Jones', date: '2024-07-29', status: 'Present' },
    { id: 4, name: 'Mary Williams', date: '2024-07-29', status: 'Leave' },
  ];

  return (
    <div>
      <h2>Attendance Records</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((record) => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.name}</td>
              <td>{record.date}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
