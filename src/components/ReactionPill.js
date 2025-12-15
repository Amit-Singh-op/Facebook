import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getReactionEmoji } from '../utils/helpers';
export const ReactionPill = ({ reactionType, count, currentUserReacted, onClick, }) => {
    if (count === 0)
        return null;
    return (_jsxs("button", { onClick: onClick, className: `flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold transition-colors ${currentUserReacted
            ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`, title: `${count} ${reactionType}${count !== 1 ? 's' : ''}`, "aria-label": `${count} ${reactionType}${count !== 1 ? 's' : ''}`, children: [_jsx("span", { children: getReactionEmoji(reactionType) }), _jsx("span", { children: count })] }));
};
