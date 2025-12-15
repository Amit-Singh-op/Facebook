import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useUserState } from './hooks/useUserState';
import Header from './components/Header';
import UserProfile from './components/UserProfile';
import FriendDiscovery from './components/FriendDiscovery';
import Settings from './components/Settings';
import Timeline from './components/Timeline';
import './App.css';

function App() {
  const currentUserId = 1; // Current logged-in user
  const {
    users,
    notifications,
    updateUserProfile,
    updateUserSettings,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
    getFriendStatus,
    getMutualFriends,
    markNotificationAsRead,
    getUnreadCount
  } = useUserState(currentUserId);

  return (
    <Router>
      <div className="app">
        <Header 
          currentUserId={currentUserId}
          users={users}
          notificationCount={getUnreadCount()}
          onNotificationRead={markNotificationAsRead}
          notifications={notifications}
        />
        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={
                <Timeline
                  currentUserId={currentUserId}
                  users={users}
                />
              }
            />
            <Route
              path="/profile/:userId"
              element={
                <UserProfile
                  currentUserId={currentUserId}
                  users={users}
                  updateUserProfile={updateUserProfile}
                  sendFriendRequest={sendFriendRequest}
                  acceptFriendRequest={acceptFriendRequest}
                  rejectFriendRequest={rejectFriendRequest}
                  removeFriend={removeFriend}
                  getFriendStatus={getFriendStatus}
                  getMutualFriends={getMutualFriends}
                />
              }
            />
            <Route
              path="/friends"
              element={
                <FriendDiscovery
                  currentUserId={currentUserId}
                  users={users}
                  sendFriendRequest={sendFriendRequest}
                  getFriendStatus={getFriendStatus}
                  getMutualFriends={getMutualFriends}
                  acceptFriendRequest={acceptFriendRequest}
                  rejectFriendRequest={rejectFriendRequest}
                />
              }
            />
            <Route
              path="/settings"
              element={
                <Settings
                  currentUserId={currentUserId}
                  users={users}
                  updateUserProfile={updateUserProfile}
                  updateUserSettings={updateUserSettings}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
