import React from 'react';
import '../../styles/admin/Settings.css';

const Settings = () => {
  return (
    <div className="settings-container">
      <h2>Settings</h2>
      <div className="settings-form">
        <div className="form-group">
          <label htmlFor="company-name">Company Name</label>
          <input type="text" id="company-name" defaultValue="HR Management" />
        </div>
        <div className="form-group">
          <label htmlFor="company-email">Company Email</label>
          <input
            type="email"
            id="company-email"
            defaultValue="contact@hrmanagement.com"
          />
        </div>
        <div className="form-group">
          <label htmlFor="company-address">Company Address</label>
          <input
            type="text"
            id="company-address"
            defaultValue="123 Main St, Anytown, USA"
          />
        </div>
        <button className="save-btn">Save Settings</button>
      </div>
    </div>
  );
};

export default Settings;
