import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiUsers, FiSettings, FiBell, FiSearch, FiMenu, FiX } from 'react-icons/fi';
import './Header.css';

function Header({ currentUserId, users, notificationCount, onNotificationRead, notifications }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const currentUser = users[currentUserId];

  const unreadNotifications = notifications.filter(n => !n.read);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          SocialNet
        </Link>

        <nav className="header-nav">
          <Link to="/" className="nav-link" title="Home">
            <FiHome size={20} />
            <span className="nav-label">Home</span>
          </Link>
          <Link to="/friends" className="nav-link" title="Friends">
            <FiUsers size={20} />
            <span className="nav-label">Friends</span>
          </Link>
          <Link to={`/profile/${currentUserId}`} className="nav-link" title="Profile">
            <img
              src={currentUser?.avatar}
              alt="Profile"
              className="avatar-small"
            />
            <span className="nav-label">Profile</span>
          </Link>
          <Link to="/settings" className="nav-link" title="Settings">
            <FiSettings size={20} />
            <span className="nav-label">Settings</span>
          </Link>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <FiSearch size={16} />
            <input
              type="text"
              placeholder="Search users..."
              className="search-input"
            />
          </div>

          <div className="notification-dropdown">
            <button
              className="notification-bell"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              <FiBell size={20} />
              {notificationCount > 0 && (
                <span className="notification-badge">{notificationCount}</span>
              )}
            </button>

            {showNotifications && (
              <div className="notification-panel">
                <div className="notification-header">
                  <h3>Notifications</h3>
                </div>
                <div className="notification-list">
                  {unreadNotifications.length > 0 ? (
                    unreadNotifications.map(notif => (
                      <div
                        key={notif.id}
                        className="notification-item unread"
                        onClick={() => onNotificationRead(notif.id)}
                      >
                        <img
                          src={users[notif.fromUserId]?.avatar}
                          alt={users[notif.fromUserId]?.name}
                          className="notification-avatar"
                        />
                        <div className="notification-content">
                          <p>
                            <strong>{users[notif.fromUserId]?.name}</strong>
                            {notif.type === 'friend_request' && ' sent you a friend request'}
                            {notif.type === 'like' && ' liked your post'}
                            {notif.type === 'comment' && ' commented on your post'}
                          </p>
                          <span className="notification-time">
                            {formatTime(notif.timestamp)}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="notification-empty">
                      <p>No new notifications</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
            <FiHome size={20} />
            Home
          </Link>
          <Link to="/friends" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
            <FiUsers size={20} />
            Friends
          </Link>
          <Link to={`/profile/${currentUserId}`} className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
            <img src={currentUser?.avatar} alt="Profile" className="avatar-small" />
            Profile
          </Link>
          <Link to="/settings" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>
            <FiSettings size={20} />
            Settings
          </Link>
        </div>
      )}
    </header>
  );
}

function formatTime(date) {
  const now = new Date();
  const diff = now - new Date(date);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(diff / (1000 * 60));

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return new Date(date).toLocaleDateString();
}

export default Header;
