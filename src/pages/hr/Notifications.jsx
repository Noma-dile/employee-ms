import React from 'react';
import '../../styles/Notifications.css';

const Notifications = ({ leaveApps, handleLeaveAction }) => {
  return (
    <div className="notifications-container">
      <h2>Leave Applications</h2>
      <div className="leave-requests">
        {leaveApps.map(app => (
          <div key={app.id} className="leave-request-card">
            <p><strong>Employee:</strong> {app.employee}</p>
            <p><strong>Reason:</strong> {app.reason}</p>
            <p><strong>Status:</strong> <span className={`status status-${app.status.toLowerCase()}`}>{app.status}</span></p>
            {app.status === 'Pending' && (
              <div className="action-buttons">
                <button onClick={() => handleLeaveAction(app.id, 'Approved')} className="btn-approve">Approve</button>
                <button onClick={() => handleLeaveAction(app.id, 'Rejected')} className="btn-reject">Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
