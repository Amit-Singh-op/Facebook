import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiEdit2, FiMapPin, FiGlobe, FiCalendar, FiUserCheck, FiUserPlus, FiTrash2 } from 'react-icons/fi';
import { getPostsByUserId } from '../mock/data';
import CoverPhotoEdit from './CoverPhotoEdit';
import PhotoGallery from './PhotoGallery';
import ActivityTimeline from './ActivityTimeline';
import FriendsList from './FriendsList';
import './UserProfile.css';

function UserProfile({
  currentUserId,
  users,
  updateUserProfile,
  sendFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  removeFriend,
  getFriendStatus,
  getMutualFriends
}) {
  const { userId } = useParams();
  const profileUserId = parseInt(userId) || currentUserId;
  const profile = users[profileUserId];
  const [activeTab, setActiveTab] = useState('about');
  const [editingCover, setEditingCover] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    if (profile) {
      setEditForm({
        bio: profile.bio,
        location: profile.location,
        website: profile.website
      });
    }
  }, [profile, profileUserId]);

  if (!profile) {
    return <div className="profile-loading">User not found</div>;
  }

  const friendStatus = getFriendStatus(currentUserId, profileUserId);
  const mutualFriends = getMutualFriends(currentUserId, profileUserId);
  const userPosts = getPostsByUserId(profileUserId);
  const isOwnProfile = currentUserId === profileUserId;

  const handleSaveProfile = () => {
    updateUserProfile(profileUserId, editForm);
    setEditingProfile(false);
  };

  const handleFriendAction = () => {
    if (friendStatus === 'none') {
      sendFriendRequest(currentUserId, profileUserId);
    } else if (friendStatus === 'request_sent') {
      rejectFriendRequest(currentUserId, profileUserId);
    } else if (friendStatus === 'request_received') {
      acceptFriendRequest(currentUserId, profileUserId);
    } else if (friendStatus === 'friends') {
      removeFriend(currentUserId, profileUserId);
    }
  };

  const getFriendButtonText = () => {
    switch (friendStatus) {
      case 'friends':
        return 'Remove Friend';
      case 'request_sent':
        return 'Cancel Request';
      case 'request_received':
        return 'Accept Request';
      default:
        return 'Add Friend';
    }
  };

  const getFriendButtonClass = () => {
    if (friendStatus === 'request_received') return 'button-success';
    if (friendStatus === 'friends') return 'button-secondary';
    return 'button-primary';
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="cover-photo-container">
          <img
            src={profile.cover}
            alt="Cover"
            className="cover-photo"
          />
          {isOwnProfile && (
            <button
              className="edit-cover-btn"
              onClick={() => setEditingCover(true)}
              title="Edit cover photo"
            >
              <FiEdit2 /> Edit Cover
            </button>
          )}
        </div>

        <div className="profile-info-section">
          <div className="profile-info">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="profile-avatar"
            />
            <div className="profile-details">
              <h1>{profile.name}</h1>
              <p className="username">@{profile.username}</p>
              {mutualFriends.length > 0 && (
                <p className="mutual-friends">
                  {mutualFriends.length} mutual friend{mutualFriends.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>
          </div>

          <div className="profile-actions">
            {!isOwnProfile && (
              <button
                className={`button ${getFriendButtonClass()}`}
                onClick={handleFriendAction}
              >
                {friendStatus === 'friends' ? (
                  <>
                    <FiUserCheck /> {getFriendButtonText()}
                  </>
                ) : (
                  <>
                    <FiUserPlus /> {getFriendButtonText()}
                  </>
                )}
              </button>
            )}
            {isOwnProfile && (
              <button
                className="button button-primary"
                onClick={() => setEditingProfile(!editingProfile)}
              >
                <FiEdit2 /> {editingProfile ? 'Cancel' : 'Edit Profile'}
              </button>
            )}
          </div>
        </div>
      </div>

      {editingCover && (
        <CoverPhotoEdit
          onClose={() => setEditingCover(false)}
          onSave={(coverUrl) => {
            updateUserProfile(profileUserId, { cover: coverUrl });
            setEditingCover(false);
          }}
        />
      )}

      <div className="profile-tabs">
        <button
          className={`tab ${activeTab === 'about' ? 'active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          About
        </button>
        <button
          className={`tab ${activeTab === 'friends' ? 'active' : ''}`}
          onClick={() => setActiveTab('friends')}
        >
          Friends ({profile.friends.length})
        </button>
        <button
          className={`tab ${activeTab === 'photos' ? 'active' : ''}`}
          onClick={() => setActiveTab('photos')}
        >
          Photos ({profile.photos.length})
        </button>
        <button
          className={`tab ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          Activity ({userPosts.length})
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'about' && (
          <div className="about-section card">
            {editingProfile ? (
              <form className="edit-form">
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    placeholder="Tell us about yourself"
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={editForm.location}
                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                    placeholder="City, State"
                  />
                </div>
                <div className="form-group">
                  <label>Website</label>
                  <input
                    type="url"
                    value={editForm.website}
                    onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                    placeholder="https://example.com"
                  />
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={handleSaveProfile}
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="about-info">
                {profile.bio && (
                  <div className="info-item">
                    <h3>Bio</h3>
                    <p>{profile.bio}</p>
                  </div>
                )}
                {profile.location && (
                  <div className="info-item">
                    <FiMapPin className="info-icon" />
                    <div>
                      <h4>Location</h4>
                      <p>{profile.location}</p>
                    </div>
                  </div>
                )}
                {profile.website && (
                  <div className="info-item">
                    <FiGlobe className="info-icon" />
                    <div>
                      <h4>Website</h4>
                      <a href={profile.website} target="_blank" rel="noopener noreferrer">
                        {profile.website}
                      </a>
                    </div>
                  </div>
                )}
                {profile.birthday && (
                  <div className="info-item">
                    <FiCalendar className="info-icon" />
                    <div>
                      <h4>Birthday</h4>
                      <p>{new Date(profile.birthday).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
                {profile.joinDate && (
                  <div className="info-item">
                    <FiCalendar className="info-icon" />
                    <div>
                      <h4>Joined</h4>
                      <p>{new Date(profile.joinDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'friends' && (
          <FriendsList
            friends={profile.friends}
            users={users}
            currentUserId={currentUserId}
            mutualFriends={mutualFriends}
          />
        )}

        {activeTab === 'photos' && (
          <PhotoGallery photos={profile.photos} />
        )}

        {activeTab === 'activity' && (
          <ActivityTimeline
            posts={userPosts}
            users={users}
            currentUserId={currentUserId}
          />
        )}
      </div>
    </div>
  );
}

export default UserProfile;
