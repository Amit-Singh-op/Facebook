import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface CommentInputProps {
  avatarUrl: string;
  placeholder?: string;
  onSubmit: (text: string) => void;
  isReply?: boolean;
}

export const CommentInput: React.FC<CommentInputProps> = ({
  avatarUrl,
  placeholder = 'Write a comment...',
  onSubmit,
  isReply = false,
}) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    onSubmit(trimmed);
    setText('');
  };

  const isDisabled = !text.trim();

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex gap-2 ${isReply ? 'ml-8' : ''}`}
    >
      <img
        src={avatarUrl}
        alt="Your avatar"
        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
      />
      <div className="flex-1 flex items-center gap-2 bg-facebook-light rounded-full px-4 py-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-sm placeholder-gray-500"
          aria-label={isReply ? 'Reply to comment' : 'Write a comment'}
        />
        <button
          type="submit"
          disabled={isDisabled}
          className="p-1 text-facebook-primary hover:text-blue-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex-shrink-0"
          aria-label="Send comment"
          title="Send"
        >
          <Send size={18} />
        </button>
      </div>
    </form>
  );
};
