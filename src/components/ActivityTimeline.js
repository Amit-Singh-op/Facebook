import React from 'react';
import { FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';
import './ActivityTimeline.css';

function ActivityTimeline({ posts, users, currentUserId }) {
  if (posts.length === 0) {
    return (
      <div className="activity-timeline empty card">
        <p>No posts yet</p>
      </div>
    );
  }

  const formatTime = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="activity-timeline">
      {posts.map((post) => (
        <div key={post.id} className="post-card card">
          <div className="post-header">
            <img
              src={users[post.userId]?.avatar}
              alt={users[post.userId]?.name}
              className="post-avatar"
            />
            <div className="post-meta">
              <h4>{users[post.userId]?.name}</h4>
              <span className="post-time">{formatTime(post.timestamp)}</span>
            </div>
          </div>

          <p className="post-content">{post.content}</p>

          <div className="post-stats">
            <span>{post.likes.length} likes</span>
            <span>{post.comments.length} comments</span>
          </div>

          <div className="post-actions">
            <button className="post-action">
              <FiHeart />
              Like
            </button>
            <button className="post-action">
              <FiMessageCircle />
              Comment
            </button>
            <button className="post-action">
              <FiShare2 />
              Share
            </button>
          </div>

          {post.comments.length > 0 && (
            <div className="comments-section">
              <div className="comments-divider" />
              {post.comments.map((comment) => (
                <div key={comment.id} className="comment">
                  <img
                    src={users[comment.userId]?.avatar}
                    alt={users[comment.userId]?.name}
                    className="comment-avatar"
                  />
                  <div className="comment-content">
                    <strong>{users[comment.userId]?.name}</strong>
                    <p>{comment.text}</p>
                    <span className="comment-time">{formatTime(comment.timestamp)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ActivityTimeline;
