import React from 'react';
import '../../styles/admin/Header.css';

const Header = ({ onLogout }) => {
  return (
    <header className="header">
      <div className="header-left">
        <span>Welcome, Admin</span>
      </div>
      <div className="header-right">
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>
    </header>
  );
};

export default Header;
