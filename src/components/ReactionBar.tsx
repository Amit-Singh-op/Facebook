import React, { useState } from 'react';
import { ThumbsUp, Heart, Laugh, AlertCircle, Frown, Zap } from 'lucide-react';
import { getReactionEmoji } from '../utils/helpers';

interface ReactionBarProps {
  onReaction: (type: string) => void;
  hasUserReacted: boolean;
  isComment?: boolean;
}

const REACTION_TYPES = [
  { id: 'like', label: 'Like', icon: '👍', color: 'hover:bg-blue-50' },
  { id: 'love', label: 'Love', icon: '❤️', color: 'hover:bg-red-50' },
  { id: 'haha', label: 'Haha', icon: '😂', color: 'hover:bg-yellow-50' },
  { id: 'wow', label: 'Wow', icon: '😮', color: 'hover:bg-yellow-50' },
  { id: 'sad', label: 'Sad', icon: '😢', color: 'hover:bg-yellow-50' },
  { id: 'angry', label: 'Angry', icon: '😠', color: 'hover:bg-red-50' },
];

export const ReactionBar: React.FC<ReactionBarProps> = ({
  onReaction,
  hasUserReacted,
  isComment = false,
}) => {
  const [showTooltips, setShowTooltips] = useState(false);

  return (
    <div className="relative">
      <button
        className={`flex items-center gap-1 px-3 py-1 rounded hover:bg-gray-100 transition-colors text-facebook-text text-sm font-semibold ${
          hasUserReacted ? 'text-facebook-primary' : ''
        }`}
        onClick={() => onReaction('like')}
        onMouseEnter={() => setShowTooltips(true)}
        onMouseLeave={() => setShowTooltips(false)}
        aria-label="Add reaction"
        aria-pressed={hasUserReacted}
        title="Like"
      >
        <ThumbsUp size={isComment ? 14 : 18} />
        {!isComment && <span>Like</span>}
      </button>

      {showTooltips && (
        <div
          className="absolute bottom-full left-0 mb-2 flex gap-1 bg-white rounded-full shadow-lg p-2 z-50 border border-gray-200"
          role="menu"
        >
          {REACTION_TYPES.map((reaction) => (
            <button
              key={reaction.id}
              className={`text-2xl p-2 rounded-full transition-all ${reaction.color} transform hover:scale-110`}
              onClick={() => {
                onReaction(reaction.id);
                setShowTooltips(false);
              }}
              title={reaction.label}
              role="menuitem"
              aria-label={`React with ${reaction.label}`}
            >
              {reaction.icon}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
