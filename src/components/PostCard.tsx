import React, { useState } from 'react';
import { Post, Comment } from '../data/mockPosts';
import { CommentInput } from './CommentInput';
import { CommentThread } from './CommentThread';
import { ReactionBar } from './ReactionBar';
import { ReactionPill } from './ReactionPill';
import { ShareModal } from './ShareModal';
import { MessageCircle, Share2, Repeat2 } from 'lucide-react';
import { formatTimeAgo, getTotalReactionCount } from '../utils/helpers';
import { useFeedStore } from '../store/feedStore';

interface PostCardProps {
  post: Post;
  currentUserAvatar: string;
}

export const PostCard: React.FC<PostCardProps> = ({ post, currentUserAvatar }) => {
  const [showComments, setShowComments] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const { toggleReaction, toggleCommentReaction, addComment, addReply } = useFeedStore();

  const totalReactions = getTotalReactionCount(post.reactionCounts);
  const totalComments = post.comments.length;

  const handleCommentSubmit = (text: string) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      authorId: 'current',
      authorName: 'You',
      authorAvatar: currentUserAvatar,
      text,
      timestamp: new Date(),
      reactions: {},
      replies: [],
      isLikedByCurrentUser: false,
    };
    addComment(post.id, newComment);
  };

  const handleAddReply = (commentId: string) => (text: string) => {
    const reply: Comment = {
      id: `reply-${Date.now()}`,
      authorId: 'current',
      authorName: 'You',
      authorAvatar: currentUserAvatar,
      text,
      timestamp: new Date(),
      reactions: {},
      replies: [],
      isLikedByCurrentUser: false,
    };
    addReply(post.id, commentId, reply);
  };

  return (
    <article className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden border border-gray-300">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={post.authorAvatar}
              alt={post.authorName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-sm">{post.authorName}</h3>
              <p
                className="text-xs text-gray-600 cursor-default"
                title={post.timestamp.toLocaleString()}
              >
                {formatTimeAgo(post.timestamp)}
              </p>
            </div>
          </div>
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
            aria-label="More options"
            title="More"
          >
            ⋯
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-3">
        <p className="text-sm leading-relaxed break-words">{post.content}</p>
      </div>

      {/* Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post attachment"
          className="w-full max-h-96 object-cover"
        />
      )}

      {/* Link Preview */}
      {post.link && (
        <div className="mx-4 my-3 border border-gray-300 rounded-lg overflow-hidden hover:opacity-80 transition-opacity cursor-pointer">
          <img
            src={post.link.image}
            alt={post.link.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-3">
            <p className="text-xs text-gray-600 uppercase font-semibold">{post.link.url}</p>
            <h4 className="font-bold text-sm mt-1">{post.link.title}</h4>
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">{post.link.description}</p>
          </div>
        </div>
      )}

      {/* Reactions Display */}
      {totalReactions > 0 && (
        <div className="px-4 py-2 flex gap-1 flex-wrap border-b border-gray-200">
          {post.reactions.map((reaction) =>
            reaction.count > 0 ? (
              <ReactionPill
                key={reaction.type}
                reactionType={reaction.type}
                count={reaction.count}
                currentUserReacted={reaction.currentUserReacted}
                onClick={() => toggleReaction(post.id, reaction.type)}
              />
            ) : null
          )}
        </div>
      )}

      {/* Interaction Stats */}
      {(totalReactions > 0 || totalComments > 0 || post.shares > 0) && (
        <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-600 border-b border-gray-200">
          <div className="flex gap-4">
            {totalReactions > 0 && (
              <span className="cursor-default" title={`${totalReactions} reactions`}>
                {totalReactions} {totalReactions === 1 ? 'reaction' : 'reactions'}
              </span>
            )}
            {(totalComments > 0 || post.shares > 0) && (
              <div className="flex gap-4">
                {totalComments > 0 && (
                  <span
                    className="cursor-default"
                    title={`${totalComments} ${totalComments === 1 ? 'comment' : 'comments'}`}
                  >
                    {totalComments} {totalComments === 1 ? 'comment' : 'comments'}
                  </span>
                )}
                {post.shares > 0 && (
                  <span className="cursor-default" title={`${post.shares} shares`}>
                    {post.shares} {post.shares === 1 ? 'share' : 'shares'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="px-4 py-2 flex items-center gap-0 border-b border-gray-200">
        <button
          onClick={() => toggleReaction(post.id, 'like')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors font-semibold text-sm ${
            post.isLikedByCurrentUser ? 'text-facebook-primary' : 'text-gray-600'
          }`}
          aria-label={post.isLikedByCurrentUser ? 'Unlike post' : 'Like post'}
          title={post.isLikedByCurrentUser ? 'Unlike' : 'Like'}
        >
          <span>👍</span>
          Like
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-600 font-semibold text-sm"
          aria-label={showComments ? 'Hide comments' : 'Show comments'}
          title={showComments ? 'Hide comments' : 'Comment'}
        >
          <MessageCircle size={18} />
          Comment
        </button>
        <button
          onClick={() => setShowShareModal(true)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-600 font-semibold text-sm"
          aria-label="Share post"
          title="Share"
        >
          <Share2 size={18} />
          Share
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-4 py-3 space-y-4 bg-gray-50">
          <CommentInput
            avatarUrl={currentUserAvatar}
            onSubmit={handleCommentSubmit}
            placeholder="Write a comment..."
          />

          {totalComments === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No comments yet. Be the first!</p>
          ) : (
            <div className="space-y-3">
              {post.comments.map((comment) => (
                <CommentThread
                  key={comment.id}
                  comment={comment}
                  currentUserAvatar={currentUserAvatar}
                  onAddReply={handleAddReply(comment.id)}
                  onToggleReaction={(reactionType) =>
                    toggleCommentReaction(post.id, comment.id, reactionType)
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        onShare={() => setShowShareModal(false)}
        postAuthorName={post.authorName}
      />
    </article>
  );
};
