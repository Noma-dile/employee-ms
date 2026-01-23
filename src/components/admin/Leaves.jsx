import React, { useState } from 'react';
import '../../styles/admin/Leaves.css';

const Leaves = () => {
  const [leaves, setLeaves] = useState([
    {
      id: 1,
      employee: 'John Doe',
      leaveType: 'Annual Leave',
      from: '2024-07-20',
      to: '2024-07-25',
      status: 'Approved',
      reason: 'Family vacation'
    },
    {
      id: 2,
      employee: 'Jane Smith',
      leaveType: 'Sick Leave',
      from: '2024-07-22',
      to: '2024-07-22',
      status: 'Pending',
      reason: 'Feeling unwell'
    },
  ]);

  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const handleOpenViewModal = (leave) => {
    setSelectedLeave(leave);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedLeave(null);
  };

  return (
    <div className="leaves-container">
      <h2>Leave Requests</h2>
      <table className="leaves-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.id}</td>
              <td>{leave.employee}</td>
              <td>{leave.leaveType}</td>
              <td>{leave.from}</td>
              <td>{leave.to}</td>
              <td>
                <span className={`status ${leave.status.toLowerCase()}`}>
                  {leave.status}
                </span>
              </td>
              <td>
                <button
                  className="action-btn view"
                  onClick={() => handleOpenViewModal(leave)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isViewModalOpen && selectedLeave && (
        <div className="modal">
          <div className="modal-content">
            <h2>Leave Request Details</h2>
            <p><strong>ID:</strong> {selectedLeave.id}</p>
            <p><strong>Employee:</strong> {selectedLeave.employee}</p>
            <p><strong>Leave Type:</strong> {selectedLeave.leaveType}</p>
            <p><strong>From:</strong> {selectedLeave.from}</p>
            <p><strong>To:</strong> {selectedLeave.to}</p>
            <p><strong>Status:</strong> {selectedLeave.status}</p>
            <p><strong>Reason:</strong> {selectedLeave.reason}</p>
            <button onClick={handleCloseViewModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaves;
