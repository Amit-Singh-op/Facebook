import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Send } from 'lucide-react';
export const CommentInput = ({ avatarUrl, placeholder = 'Write a comment...', onSubmit, isReply = false, }) => {
    const [text, setText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed)
            return;
        onSubmit(trimmed);
        setText('');
    };
    const isDisabled = !text.trim();
    return (_jsxs("form", { onSubmit: handleSubmit, className: `flex gap-2 ${isReply ? 'ml-8' : ''}`, children: [_jsx("img", { src: avatarUrl, alt: "Your avatar", className: "w-8 h-8 rounded-full object-cover flex-shrink-0" }), _jsxs("div", { className: "flex-1 flex items-center gap-2 bg-facebook-light rounded-full px-4 py-2", children: [_jsx("input", { type: "text", value: text, onChange: (e) => setText(e.target.value), placeholder: placeholder, className: "flex-1 bg-transparent outline-none text-sm placeholder-gray-500", "aria-label": isReply ? 'Reply to comment' : 'Write a comment' }), _jsx("button", { type: "submit", disabled: isDisabled, className: "p-1 text-facebook-primary hover:text-blue-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex-shrink-0", "aria-label": "Send comment", title: "Send", children: _jsx(Send, { size: 18 }) })] })] }));
};
