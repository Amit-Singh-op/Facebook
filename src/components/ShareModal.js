import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { X } from 'lucide-react';
export const ShareModal = ({ isOpen, onClose, onShare, postAuthorName, }) => {
    const [message, setMessage] = useState('');
    const handleShare = () => {
        onShare(message);
        setMessage('');
        onClose();
    };
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50", onClick: onClose, role: "dialog", "aria-modal": "true", "aria-labelledby": "share-modal-title", children: _jsxs("div", { className: "bg-white rounded-lg shadow-xl w-96 max-w-[90%]", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "flex items-center justify-between p-4 border-b border-gray-300", children: [_jsx("h2", { id: "share-modal-title", className: "text-xl font-bold", children: "Share Post" }), _jsx("button", { onClick: onClose, className: "p-1 hover:bg-gray-100 rounded-full transition-colors", "aria-label": "Close modal", title: "Close", children: _jsx(X, { size: 24 }) })] }), _jsxs("div", { className: "p-4 space-y-4", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "share-message", className: "block text-sm font-semibold mb-2", children: "Say something about this..." }), _jsx("textarea", { id: "share-message", value: message, onChange: (e) => setMessage(e.target.value), placeholder: `Share ${postAuthorName}'s post...`, className: "w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-facebook-primary resize-none", rows: 4 })] }), _jsxs("div", { className: "bg-gray-100 p-3 rounded-lg", children: [_jsx("p", { className: "text-xs text-gray-600 mb-2", children: "Share on:" }), _jsx("div", { className: "flex gap-2", children: ['Feed', 'Story', 'Message'].map((option) => (_jsx("button", { className: "flex-1 p-2 bg-white rounded hover:bg-gray-50 border border-gray-300 text-sm font-semibold text-gray-700 transition-colors", "aria-label": `Share on ${option}`, children: option }, option))) })] })] }), _jsxs("div", { className: "flex gap-2 p-4 border-t border-gray-300", children: [_jsx("button", { onClick: onClose, className: "flex-1 px-4 py-2 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors", "aria-label": "Cancel sharing", children: "Cancel" }), _jsx("button", { onClick: handleShare, disabled: !message.trim(), className: "flex-1 px-4 py-2 bg-facebook-primary text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors", "aria-label": "Share post", children: "Share" })] })] }) }));
};
