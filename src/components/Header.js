import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <h1>facebook</h1>
        </div>

        <div className="header-search">
          <input
            type="text"
            placeholder="Search Facebook"
            disabled
          />
        </div>

        <div className="header-user">
          <div className="user-profile">
            <button
              className="avatar-button"
              onClick={() => setShowDropdown(!showDropdown)}
              aria-label="User menu"
            >
              <img src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
              <span className="user-name">{user.firstName}</span>
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <img src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
                  <div className="dropdown-user-info">
                    <p className="dropdown-name">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="dropdown-email">{user.email}</p>
                  </div>
                </div>

                <div className="dropdown-divider" />

                <button className="dropdown-item" disabled>
                  📱 Edit Profile
                </button>
                <button className="dropdown-item" disabled>
                  ⚙️ Settings
                </button>
                <button className="dropdown-item" disabled>
                  🌙 Dark Mode
                </button>

                <div className="dropdown-divider" />

                <button className="dropdown-item logout" onClick={handleLogout}>
                  🚪 Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
