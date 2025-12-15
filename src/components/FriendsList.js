import React from 'react';
import { Link } from 'react-router-dom';
import './FriendsList.css';

function FriendsList({ friends, users, currentUserId, mutualFriends }) {
  if (friends.length === 0) {
    return (
      <div className="friends-list empty card">
        <p>No friends yet</p>
      </div>
    );
  }

  return (
    <div className="friends-list card">
      <div className="friends-grid">
        {friends.map((friendId) => {
          const friend = users[friendId];
          const mutualCount = mutualFriends.filter(id => users[id]?.friends.includes(friendId)).length;

          return (
            <Link
              key={friendId}
              to={`/profile/${friendId}`}
              className="friend-card"
            >
              <img src={friend?.avatar} alt={friend?.name} className="friend-avatar" />
              <h3>{friend?.name}</h3>
              <p className="friend-username">@{friend?.username}</p>
              {mutualCount > 0 && (
                <p className="mutual-count">
                  {mutualCount} mutual friend{mutualCount !== 1 ? 's' : ''}
                </p>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default FriendsList;
