export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) {
    return 'just now';
  }
  
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes}m ago`;
  }
  
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }
  
  const days = Math.floor(hours / 24);
  if (days < 7) {
    return `${days}d ago`;
  }
  
  const weeks = Math.floor(days / 7);
  if (weeks < 4) {
    return `${weeks}w ago`;
  }
  
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
};

export const getReactionEmoji = (type: string): string => {
  const emojiMap: Record<string, string> = {
    like: '👍',
    love: '❤️',
    haha: '😂',
    wow: '😮',
    sad: '😢',
    angry: '😠',
  };
  return emojiMap[type] || '👍';
};

export const getTotalReactionCount = (reactionCounts: Record<string, number>): number => {
  return Object.values(reactionCounts).reduce((sum, count) => sum + count, 0);
};

export const cn = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter((c) => typeof c === 'string').join(' ');
};
