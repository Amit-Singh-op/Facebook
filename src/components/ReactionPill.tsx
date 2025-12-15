import React from 'react';
import { getReactionEmoji } from '../utils/helpers';

interface ReactionPillProps {
  reactionType: string;
  count: number;
  currentUserReacted: boolean;
  onClick: () => void;
}

export const ReactionPill: React.FC<ReactionPillProps> = ({
  reactionType,
  count,
  currentUserReacted,
  onClick,
}) => {
  if (count === 0) return null;

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold transition-colors ${
        currentUserReacted
          ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      }`}
      title={`${count} ${reactionType}${count !== 1 ? 's' : ''}`}
      aria-label={`${count} ${reactionType}${count !== 1 ? 's' : ''}`}
    >
      <span>{getReactionEmoji(reactionType)}</span>
      <span>{count}</span>
    </button>
  );
};
