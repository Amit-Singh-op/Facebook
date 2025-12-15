import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ThumbsUp } from 'lucide-react';
const REACTION_TYPES = [
    { id: 'like', label: 'Like', icon: '👍', color: 'hover:bg-blue-50' },
    { id: 'love', label: 'Love', icon: '❤️', color: 'hover:bg-red-50' },
    { id: 'haha', label: 'Haha', icon: '😂', color: 'hover:bg-yellow-50' },
    { id: 'wow', label: 'Wow', icon: '😮', color: 'hover:bg-yellow-50' },
    { id: 'sad', label: 'Sad', icon: '😢', color: 'hover:bg-yellow-50' },
    { id: 'angry', label: 'Angry', icon: '😠', color: 'hover:bg-red-50' },
];
export const ReactionBar = ({ onReaction, hasUserReacted, isComment = false, }) => {
    const [showTooltips, setShowTooltips] = useState(false);
    return (_jsxs("div", { className: "relative", children: [_jsxs("button", { className: `flex items-center gap-1 px-3 py-1 rounded hover:bg-gray-100 transition-colors text-facebook-text text-sm font-semibold ${hasUserReacted ? 'text-facebook-primary' : ''}`, onClick: () => onReaction('like'), onMouseEnter: () => setShowTooltips(true), onMouseLeave: () => setShowTooltips(false), "aria-label": "Add reaction", "aria-pressed": hasUserReacted, title: "Like", children: [_jsx(ThumbsUp, { size: isComment ? 14 : 18 }), !isComment && _jsx("span", { children: "Like" })] }), showTooltips && (_jsx("div", { className: "absolute bottom-full left-0 mb-2 flex gap-1 bg-white rounded-full shadow-lg p-2 z-50 border border-gray-200", role: "menu", children: REACTION_TYPES.map((reaction) => (_jsx("button", { className: `text-2xl p-2 rounded-full transition-all ${reaction.color} transform hover:scale-110`, onClick: () => {
                        onReaction(reaction.id);
                        setShowTooltips(false);
                    }, title: reaction.label, role: "menuitem", "aria-label": `React with ${reaction.label}`, children: reaction.icon }, reaction.id))) }))] }));
};
