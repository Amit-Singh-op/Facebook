import React, { useState } from 'react';
import { Comment } from '../data/mockPosts';
import { CommentInput } from './CommentInput';
import { ReactionBar } from './ReactionBar';
import { formatTimeAgo } from '../utils/helpers';

interface CommentThreadProps {
  comment: Comment;
  currentUserAvatar: string;
  onAddReply: (text: string) => void;
  onToggleReaction: (reactionType: string) => void;
  level?: number;
}

export const CommentThread: React.FC<CommentThreadProps> = ({
  comment,
  currentUserAvatar,
  onAddReply,
  onToggleReaction,
  level = 0,
}) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const hasReplies = comment.replies.length > 0;

  return (
    <div className={`space-y-2 ${level > 0 ? 'ml-8' : ''}`}>
      <div className="flex gap-2">
        <img
          src={comment.authorAvatar}
          alt={comment.authorName}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1">
          <div className="bg-facebook-light rounded-lg px-3 py-2">
            <h4 className="font-semibold text-sm">{comment.authorName}</h4>
            <p className="text-sm text-gray-700 break-words">{comment.text}</p>
          </div>

          <div className="flex gap-2 items-center mt-1 text-xs text-gray-600">
            <span className="cursor-default" title={comment.timestamp.toLocaleString()}>
              {formatTimeAgo(comment.timestamp)}
            </span>
            <button
              onClick={() => onToggleReaction('like')}
              className={`hover:text-blue-600 transition-colors ${
                comment.isLikedByCurrentUser ? 'text-blue-600 font-semibold' : ''
              }`}
              aria-label={`Like comment${comment.isLikedByCurrentUser ? ' (liked)' : ''}`}
              title={comment.isLikedByCurrentUser ? 'Unlike' : 'Like'}
            >
              Like
            </button>
            <button
              onClick={() => setShowReplyInput(!showReplyInput)}
              className="hover:text-blue-600 transition-colors"
              aria-label={showReplyInput ? 'Cancel reply' : 'Reply to comment'}
              title={showReplyInput ? 'Cancel' : 'Reply'}
            >
              Reply
            </button>
          </div>

          {Object.entries(comment.reactions).length > 0 && (
            <div className="flex gap-1 mt-2 flex-wrap">
              {Object.entries(comment.reactions).map(([type, count]) =>
                count > 0 ? (
                  <button
                    key={type}
                    onClick={() => onToggleReaction(type)}
                    className="text-xs px-2 py-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                    aria-label={`${count} ${type}${count !== 1 ? 's' : ''}`}
                    title={`${count} ${type}${count !== 1 ? 's' : ''}`}
                  >
                    👍 {count}
                  </button>
                ) : null
              )}
            </div>
          )}
        </div>
      </div>

      {showReplyInput && (
        <CommentInput
          avatarUrl={currentUserAvatar}
          placeholder={`Reply to ${comment.authorName}...`}
          onSubmit={(text) => {
            onAddReply(text);
            setShowReplyInput(false);
          }}
          isReply
        />
      )}

      {hasReplies && (
        <div className="space-y-2">
          {comment.replies.map((reply) => (
            <CommentThread
              key={reply.id}
              comment={reply}
              currentUserAvatar={currentUserAvatar}
              onAddReply={(text) => {
                // Handle nested reply
              }}
              onToggleReaction={(reactionType) => {
                // Handle nested comment reaction
              }}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};
