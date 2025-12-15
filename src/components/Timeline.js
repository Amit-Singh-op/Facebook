import React, { useState } from 'react';
import { mockPosts } from '../mock/data';
import { FiHeart, FiMessageCircle, FiShare2 } from 'react-icons/fi';
import './Timeline.css';

function Timeline({ currentUserId, users }) {
  const [posts, setPosts] = useState(mockPosts);
  const [likedPosts, setLikedPosts] = useState(new Set());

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

  const toggleLike = (postId) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(postId)) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    setLikedPosts(newLiked);
  };

  return (
    <div className="timeline container">
      <div className="timeline-header">
        <h1>Home Feed</h1>
        <p>Check out what your friends are up to</p>
      </div>

      <div className="posts-feed">
        {posts.map((post) => {
          const author = users[post.userId];
          const isLiked = likedPosts.has(post.id);
          const likeCount = post.likes.length + (isLiked ? 1 : 0);

          return (
            <div key={post.id} className="post-card card">
              <div className="post-header">
                <img
                  src={author?.avatar}
                  alt={author?.name}
                  className="post-avatar"
                />
                <div className="post-meta">
                  <h4>{author?.name}</h4>
                  <span className="post-time">{formatTime(post.timestamp)}</span>
                </div>
              </div>

              <p className="post-content">{post.content}</p>

              <div className="post-stats">
                <span>
                  <FiHeart size={14} />
                  {likeCount} likes
                </span>
                <span>
                  <FiMessageCircle size={14} />
                  {post.comments.length} comments
                </span>
              </div>

              <div className="post-actions">
                <button
                  className={`post-action ${isLiked ? 'liked' : ''}`}
                  onClick={() => toggleLike(post.id)}
                  title="Like this post"
                >
                  <FiHeart size={18} />
                  Like
                </button>
                <button className="post-action">
                  <FiMessageCircle size={18} />
                  Comment
                </button>
                <button className="post-action">
                  <FiShare2 size={18} />
                  Share
                </button>
              </div>

              {post.comments.length > 0 && (
                <div className="comments-section">
                  <div className="comments-divider" />
                  <div className="comments-list">
                    {post.comments.slice(0, 2).map((comment) => (
                      <div key={comment.id} className="comment">
                        <img
                          src={users[comment.userId]?.avatar}
                          alt={users[comment.userId]?.name}
                          className="comment-avatar"
                        />
                        <div className="comment-content">
                          <strong>{users[comment.userId]?.name}</strong>
                          <p>{comment.text}</p>
                        </div>
                      </div>
                    ))}
                    {post.comments.length > 2 && (
                      <div className="view-more-comments">
                        View {post.comments.length - 2} more comment
                        {post.comments.length - 2 !== 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Timeline;
