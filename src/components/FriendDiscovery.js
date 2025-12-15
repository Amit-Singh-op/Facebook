import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiUserPlus, FiUserCheck, FiUserX } from 'react-icons/fi';
import { getAllUsers } from '../mock/data';
import './FriendDiscovery.css';

function FriendDiscovery({
  currentUserId,
  users,
  sendFriendRequest,
  getFriendStatus,
  getMutualFriends,
  acceptFriendRequest,
  rejectFriendRequest
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const allUsers = useMemo(() => getAllUsers(), []);
  const currentUser = users[currentUserId];

  const filteredUsers = useMemo(() => {
    let results = allUsers.filter(user => {
      if (user.id === currentUserId) return false;

      const searchLower = searchQuery.toLowerCase();
      const matches = user.name.toLowerCase().includes(searchLower) ||
                     user.username.toLowerCase().includes(searchLower) ||
                     (user.bio && user.bio.toLowerCase().includes(searchLower));

      if (!matches) return false;

      const status = getFriendStatus(currentUserId, user.id);

      switch (activeFilter) {
        case 'friends':
          return status === 'friends';
        case 'requests':
          return status === 'request_received' || status === 'request_sent';
        case 'suggestions':
          return status === 'none';
        default:
          return true;
      }
    });

    return results.sort((a, b) => {
      // Sort by mutual friends count
      const aMutual = getMutualFriends(currentUserId, a.id).length;
      const bMutual = getMutualFriends(currentUserId, b.id).length;
      return bMutual - aMutual;
    });
  }, [searchQuery, activeFilter, currentUserId, allUsers, getFriendStatus, getMutualFriends]);

  const handleFriendAction = (userId, currentStatus) => {
    if (currentStatus === 'none') {
      sendFriendRequest(currentUserId, userId);
    } else if (currentStatus === 'request_sent') {
      rejectFriendRequest(currentUserId, userId);
    } else if (currentStatus === 'request_received') {
      acceptFriendRequest(currentUserId, userId);
    }
  };

  const getFriendButtonInfo = (status) => {
    switch (status) {
      case 'friends':
        return { text: 'Friends', icon: FiUserCheck, className: 'button-success' };
      case 'request_sent':
        return { text: 'Pending', icon: FiUserX, className: 'button-secondary' };
      case 'request_received':
        return { text: 'Accept', icon: FiUserPlus, className: 'button-primary' };
      default:
        return { text: 'Add Friend', icon: FiUserPlus, className: 'button-primary' };
    }
  };

  return (
    <div className="friend-discovery container">
      <div className="discovery-header card">
        <h1>Friend Discovery</h1>
        <div className="search-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, username, or interests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="filter-tabs">
        <button
          className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Users ({allUsers.filter(u => u.id !== currentUserId).length})
        </button>
        <button
          className={`filter-tab ${activeFilter === 'suggestions' ? 'active' : ''}`}
          onClick={() => setActiveFilter('suggestions')}
        >
          Suggestions
        </button>
        <button
          className={`filter-tab ${activeFilter === 'friends' ? 'active' : ''}`}
          onClick={() => setActiveFilter('friends')}
        >
          Friends ({currentUser?.friends.length || 0})
        </button>
        <button
          className={`filter-tab ${activeFilter === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveFilter('requests')}
        >
          Requests (
          {(currentUser?.receivedRequests.length || 0) + (currentUser?.sentRequests.length || 0)}
          )
        </button>
      </div>

      <div className="users-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => {
            const status = getFriendStatus(currentUserId, user.id);
            const mutualFriends = getMutualFriends(currentUserId, user.id);
            const buttonInfo = getFriendButtonInfo(status);
            const Icon = buttonInfo.icon;

            return (
              <div key={user.id} className="user-card card">
                <Link to={`/profile/${user.id}`} className="user-card-link">
                  <img src={user.avatar} alt={user.name} className="user-avatar" />
                  <div className="user-info">
                    <h3>{user.name}</h3>
                    <p className="user-username">@{user.username}</p>
                    {user.bio && <p className="user-bio">{user.bio}</p>}
                    {user.location && <p className="user-location">{user.location}</p>}
                  </div>
                </Link>

                {mutualFriends.length > 0 && (
                  <div className="mutual-friends-info">
                    <div className="mutual-avatars">
                      {mutualFriends.slice(0, 3).map(friendId => (
                        <img
                          key={friendId}
                          src={users[friendId]?.avatar}
                          alt={users[friendId]?.name}
                          className="mutual-avatar"
                          title={users[friendId]?.name}
                        />
                      ))}
                    </div>
                    <p className="mutual-text">
                      {mutualFriends.length} mutual friend{mutualFriends.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                )}

                <button
                  className={`button ${buttonInfo.className}`}
                  onClick={() => handleFriendAction(user.id, status)}
                  disabled={status === 'friends'}
                >
                  <Icon size={16} />
                  {buttonInfo.text}
                </button>
              </div>
            );
          })
        ) : (
          <div className="no-results card">
            <p>No users found matching your criteria</p>
            {searchQuery && (
              <button
                className="button button-secondary"
                onClick={() => setSearchQuery('')}
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default FriendDiscovery;
