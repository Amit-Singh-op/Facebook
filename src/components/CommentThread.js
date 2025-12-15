import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { CommentInput } from './CommentInput';
import { formatTimeAgo } from '../utils/helpers';
export const CommentThread = ({ comment, currentUserAvatar, onAddReply, onToggleReaction, level = 0, }) => {
    const [showReplyInput, setShowReplyInput] = useState(false);
    const hasReplies = comment.replies.length > 0;
    return (_jsxs("div", { className: `space-y-2 ${level > 0 ? 'ml-8' : ''}`, children: [_jsxs("div", { className: "flex gap-2", children: [_jsx("img", { src: comment.authorAvatar, alt: comment.authorName, className: "w-8 h-8 rounded-full object-cover flex-shrink-0" }), _jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "bg-facebook-light rounded-lg px-3 py-2", children: [_jsx("h4", { className: "font-semibold text-sm", children: comment.authorName }), _jsx("p", { className: "text-sm text-gray-700 break-words", children: comment.text })] }), _jsxs("div", { className: "flex gap-2 items-center mt-1 text-xs text-gray-600", children: [_jsx("span", { className: "cursor-default", title: comment.timestamp.toLocaleString(), children: formatTimeAgo(comment.timestamp) }), _jsx("button", { onClick: () => onToggleReaction('like'), className: `hover:text-blue-600 transition-colors ${comment.isLikedByCurrentUser ? 'text-blue-600 font-semibold' : ''}`, "aria-label": `Like comment${comment.isLikedByCurrentUser ? ' (liked)' : ''}`, title: comment.isLikedByCurrentUser ? 'Unlike' : 'Like', children: "Like" }), _jsx("button", { onClick: () => setShowReplyInput(!showReplyInput), className: "hover:text-blue-600 transition-colors", "aria-label": showReplyInput ? 'Cancel reply' : 'Reply to comment', title: showReplyInput ? 'Cancel' : 'Reply', children: "Reply" })] }), Object.entries(comment.reactions).length > 0 && (_jsx("div", { className: "flex gap-1 mt-2 flex-wrap", children: Object.entries(comment.reactions).map(([type, count]) => count > 0 ? (_jsxs("button", { onClick: () => onToggleReaction(type), className: "text-xs px-2 py-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors", "aria-label": `${count} ${type}${count !== 1 ? 's' : ''}`, title: `${count} ${type}${count !== 1 ? 's' : ''}`, children: ["\uD83D\uDC4D ", count] }, type)) : null) }))] })] }), showReplyInput && (_jsx(CommentInput, { avatarUrl: currentUserAvatar, placeholder: `Reply to ${comment.authorName}...`, onSubmit: (text) => {
                    onAddReply(text);
                    setShowReplyInput(false);
                }, isReply: true })), hasReplies && (_jsx("div", { className: "space-y-2", children: comment.replies.map((reply) => (_jsx(CommentThread, { comment: reply, currentUserAvatar: currentUserAvatar, onAddReply: () => {
                        // Handle nested reply
                    }, onToggleReaction: () => {
                        // Handle nested comment reaction
                    }, level: level + 1 }, reply.id))) }))] }));
};
