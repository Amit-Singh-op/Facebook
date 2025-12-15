import React from 'react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import '../styles/feed.css';

const FeedPage = () => {
  const { user } = useAuth();

  return (
    <div className="feed-container">
      <Header />
      <main className="feed-main">
        <div className="feed-welcome">
          <h1>Welcome, {user?.firstName}!</h1>
          <p>Your news feed will appear here</p>
          <div className="feed-placeholder">
            <p>👋 This is a protected page showing your authenticated session</p>
            <p>Your avatar and name are displayed in the header</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FeedPage;
