import React, { useState, useEffect } from 'react';
import { FiSave, FiAlertCircle } from 'react-icons/fi';
import './Settings.css';

function Settings({ currentUserId, users, updateUserProfile, updateUserSettings }) {
  const user = users[currentUserId];
  const [activeTab, setActiveTab] = useState('account');
  const [saved, setSaved] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || ''
  });
  const [privacySettings, setPrivacySettings] = useState({
    privacy: user?.settings?.privacy || 'public'
  });
  const [notificationSettings, setNotificationSettings] = useState({
    likes: user?.settings?.notifications?.likes !== false,
    comments: user?.settings?.notifications?.comments !== false,
    friendRequests: user?.settings?.notifications?.friendRequests !== false,
    messages: user?.settings?.notifications?.messages !== false
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(
    user?.settings?.twoFactor || false
  );

  useEffect(() => {
    setSaved(false);
  }, [profileForm, privacySettings, notificationSettings, twoFactorEnabled]);

  const handleSaveProfile = () => {
    updateUserProfile(currentUserId, profileForm);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleSavePrivacy = () => {
    updateUserSettings(currentUserId, privacySettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleSaveNotifications = () => {
    updateUserSettings(currentUserId, {
      notifications: notificationSettings
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleTwoFactor = () => {
    updateUserSettings(currentUserId, {
      twoFactor: !twoFactorEnabled
    });
    setTwoFactorEnabled(!twoFactorEnabled);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="settings-container container">
      <div className="settings-header">
        <h1>Settings & Preferences</h1>
        {saved && (
          <div className="save-notification">
            ✓ Settings saved successfully
          </div>
        )}
      </div>

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <button
            className={`settings-tab ${activeTab === 'account' ? 'active' : ''}`}
            onClick={() => setActiveTab('account')}
          >
            Account Settings
          </button>
          <button
            className={`settings-tab ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            Privacy
          </button>
          <button
            className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </button>
          <button
            className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Security
          </button>
        </aside>

        <main className="settings-content">
          {activeTab === 'account' && (
            <div className="settings-section card">
              <h2>Account Settings</h2>
              <form className="settings-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    value={profileForm.name}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, name: e.target.value })
                    }
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, email: e.target.value })
                    }
                    placeholder="your@email.com"
                  />
                  <small className="form-help">
                    We'll never share your email with anyone
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    value={profileForm.bio}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bio: e.target.value })
                    }
                    placeholder="Tell us about yourself"
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    id="location"
                    type="text"
                    value={profileForm.location}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, location: e.target.value })
                    }
                    placeholder="City, State or Country"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="url"
                    value={profileForm.website}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, website: e.target.value })
                    }
                    placeholder="https://yourwebsite.com"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={handleSaveProfile}
                  >
                    <FiSave /> Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="settings-section card">
              <h2>Privacy Settings</h2>
              <form className="settings-form">
                <div className="form-group">
                  <label htmlFor="privacy">Profile Visibility</label>
                  <select
                    id="privacy"
                    value={privacySettings.privacy}
                    onChange={(e) =>
                      setPrivacySettings({ ...privacySettings, privacy: e.target.value })
                    }
                  >
                    <option value="public">Public - Everyone can see my profile</option>
                    <option value="friends">Friends Only - Only friends can see</option>
                    <option value="private">Private - Only me</option>
                  </select>
                </div>

                <div className="info-box">
                  <FiAlertCircle />
                  <div>
                    <strong>Profile Visibility:</strong>
                    <p>
                      {privacySettings.privacy === 'public' &&
                        'Your profile is visible to everyone on the platform.'}
                      {privacySettings.privacy === 'friends' &&
                        'Only your friends can see your profile and posts.'}
                      {privacySettings.privacy === 'private' &&
                        'Only you can see your profile. No one else can find you.'}
                    </p>
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={handleSavePrivacy}
                  >
                    <FiSave /> Save Privacy Settings
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section card">
              <h2>Notification Preferences</h2>
              <p className="section-description">
                Choose what notifications you'd like to receive
              </p>
              <form className="settings-form">
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.likes}
                      onChange={(e) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          likes: e.target.checked
                        })
                      }
                    />
                    <span>Notify me when someone likes my posts</span>
                  </label>
                </div>

                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.comments}
                      onChange={(e) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          comments: e.target.checked
                        })
                      }
                    />
                    <span>Notify me when someone comments on my posts</span>
                  </label>
                </div>

                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.friendRequests}
                      onChange={(e) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          friendRequests: e.target.checked
                        })
                      }
                    />
                    <span>Notify me of friend requests</span>
                  </label>
                </div>

                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={notificationSettings.messages}
                      onChange={(e) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          messages: e.target.checked
                        })
                      }
                    />
                    <span>Notify me of new messages</span>
                  </label>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={handleSaveNotifications}
                  >
                    <FiSave /> Save Notification Settings
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section card">
              <h2>Security Settings</h2>
              <form className="settings-form">
                <div className="security-item">
                  <div className="security-info">
                    <h3>Two-Factor Authentication</h3>
                    <p>
                      Add an extra layer of security to your account by requiring a code
                      in addition to your password.
                    </p>
                  </div>
                  <button
                    type="button"
                    className={`button ${twoFactorEnabled ? 'button-secondary' : 'button-primary'}`}
                    onClick={handleTwoFactor}
                  >
                    {twoFactorEnabled ? 'Disable' : 'Enable'} 2FA
                  </button>
                </div>

                {twoFactorEnabled && (
                  <div className="info-box success">
                    <FiAlertCircle />
                    <div>
                      <strong>Two-Factor Authentication is enabled</strong>
                      <p>Your account has an extra layer of security enabled.</p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Settings;
