import React from 'react';

const LeaveRequests = () => {
  // Dummy data for leave requests
  const leaveRequests = [
    { id: 1, name: 'John Doe', startDate: '2024-08-05', endDate: '2024-08-10', reason: 'Vacation' },
    { id: 2, name: 'Jane Smith', startDate: '2024-08-01', endDate: '2024-08-02', reason: 'Sick Leave' },
    { id: 3, name: 'Peter Jones', startDate: '2024-08-15', endDate: '2024-08-15', reason: 'Personal' },
  ];

  return (
    <div>
      <h2>Leave Requests</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaveRequests.map((request) => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.name}</td>
              <td>{request.startDate}</td>
              <td>{request.endDate}</td>
              <td>{request.reason}</td>
              <td>
                <button>Approve</button>
                <button>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveRequests;
