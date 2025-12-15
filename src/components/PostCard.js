import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { CommentInput } from './CommentInput';
import { CommentThread } from './CommentThread';
import { ReactionPill } from './ReactionPill';
import { ShareModal } from './ShareModal';
import { MessageCircle, Share2 } from 'lucide-react';
import { formatTimeAgo, getTotalReactionCount } from '../utils/helpers';
import { useFeedStore } from '../store/feedStore';
export const PostCard = ({ post, currentUserAvatar }) => {
    const [showComments, setShowComments] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const { toggleReaction, toggleCommentReaction, addComment, addReply } = useFeedStore();
    const totalReactions = getTotalReactionCount(post.reactionCounts);
    const totalComments = post.comments.length;
    const handleCommentSubmit = (text) => {
        const newComment = {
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
    const handleAddReply = (commentId) => (text) => {
        const reply = {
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
    return (_jsxs("article", { className: "bg-white rounded-lg shadow-sm mb-4 overflow-hidden border border-gray-300", children: [_jsx("div", { className: "p-4 border-b border-gray-200", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: post.authorAvatar, alt: post.authorName, className: "w-10 h-10 rounded-full object-cover" }), _jsxs("div", { children: [_jsx("h3", { className: "font-bold text-sm", children: post.authorName }), _jsx("p", { className: "text-xs text-gray-600 cursor-default", title: post.timestamp.toLocaleString(), children: formatTimeAgo(post.timestamp) })] })] }), _jsx("button", { className: "p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600", "aria-label": "More options", title: "More", children: "\u22EF" })] }) }), _jsx("div", { className: "px-4 py-3", children: _jsx("p", { className: "text-sm leading-relaxed break-words", children: post.content }) }), post.image && (_jsx("img", { src: post.image, alt: "Post attachment", className: "w-full max-h-96 object-cover" })), post.link && (_jsxs("div", { className: "mx-4 my-3 border border-gray-300 rounded-lg overflow-hidden hover:opacity-80 transition-opacity cursor-pointer", children: [_jsx("img", { src: post.link.image, alt: post.link.title, className: "w-full h-48 object-cover" }), _jsxs("div", { className: "p-3", children: [_jsx("p", { className: "text-xs text-gray-600 uppercase font-semibold", children: post.link.url }), _jsx("h4", { className: "font-bold text-sm mt-1", children: post.link.title }), _jsx("p", { className: "text-xs text-gray-600 mt-1 line-clamp-2", children: post.link.description })] })] })), totalReactions > 0 && (_jsx("div", { className: "px-4 py-2 flex gap-1 flex-wrap border-b border-gray-200", children: post.reactions.map((reaction) => reaction.count > 0 ? (_jsx(ReactionPill, { reactionType: reaction.type, count: reaction.count, currentUserReacted: reaction.currentUserReacted, onClick: () => toggleReaction(post.id, reaction.type) }, reaction.type)) : null) })), (totalReactions > 0 || totalComments > 0 || post.shares > 0) && (_jsx("div", { className: "px-4 py-2 flex items-center justify-between text-xs text-gray-600 border-b border-gray-200", children: _jsxs("div", { className: "flex gap-4", children: [totalReactions > 0 && (_jsxs("span", { className: "cursor-default", title: `${totalReactions} reactions`, children: [totalReactions, " ", totalReactions === 1 ? 'reaction' : 'reactions'] })), (totalComments > 0 || post.shares > 0) && (_jsxs("div", { className: "flex gap-4", children: [totalComments > 0 && (_jsxs("span", { className: "cursor-default", title: `${totalComments} ${totalComments === 1 ? 'comment' : 'comments'}`, children: [totalComments, " ", totalComments === 1 ? 'comment' : 'comments'] })), post.shares > 0 && (_jsxs("span", { className: "cursor-default", title: `${post.shares} shares`, children: [post.shares, " ", post.shares === 1 ? 'share' : 'shares'] }))] }))] }) })), _jsxs("div", { className: "px-4 py-2 flex items-center gap-0 border-b border-gray-200", children: [_jsxs("button", { onClick: () => toggleReaction(post.id, 'like'), className: `flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors font-semibold text-sm ${post.isLikedByCurrentUser ? 'text-facebook-primary' : 'text-gray-600'}`, "aria-label": post.isLikedByCurrentUser ? 'Unlike post' : 'Like post', title: post.isLikedByCurrentUser ? 'Unlike' : 'Like', children: [_jsx("span", { children: "\uD83D\uDC4D" }), "Like"] }), _jsxs("button", { onClick: () => setShowComments(!showComments), className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-600 font-semibold text-sm", "aria-label": showComments ? 'Hide comments' : 'Show comments', title: showComments ? 'Hide comments' : 'Comment', children: [_jsx(MessageCircle, { size: 18 }), "Comment"] }), _jsxs("button", { onClick: () => setShowShareModal(true), className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-600 font-semibold text-sm", "aria-label": "Share post", title: "Share", children: [_jsx(Share2, { size: 18 }), "Share"] })] }), showComments && (_jsxs("div", { className: "px-4 py-3 space-y-4 bg-gray-50", children: [_jsx(CommentInput, { avatarUrl: currentUserAvatar, onSubmit: handleCommentSubmit, placeholder: "Write a comment..." }), totalComments === 0 ? (_jsx("p", { className: "text-sm text-gray-500 text-center py-4", children: "No comments yet. Be the first!" })) : (_jsx("div", { className: "space-y-3", children: post.comments.map((comment) => (_jsx(CommentThread, { comment: comment, currentUserAvatar: currentUserAvatar, onAddReply: handleAddReply(comment.id), onToggleReaction: (reactionType) => toggleCommentReaction(post.id, comment.id, reactionType) }, comment.id))) }))] })), _jsx(ShareModal, { isOpen: showShareModal, onClose: () => setShowShareModal(false), onShare: () => setShowShareModal(false), postAuthorName: post.authorName })] }));
};
