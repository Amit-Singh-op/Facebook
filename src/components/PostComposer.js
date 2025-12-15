import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Image, Smile, MapPin } from 'lucide-react';
import { useFeedStore } from '../store/feedStore';
export const PostComposer = ({ currentUserName, currentUserAvatar, }) => {
    const [content, setContent] = useState('');
    const [isComposing, setIsComposing] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const { addPost } = useFeedStore();
    const handleSubmit = () => {
        const trimmed = content.trim();
        if (!trimmed) {
            return;
        }
        const newPost = {
            id: `post-${Date.now()}`,
            authorId: 'current',
            authorName: currentUserName,
            authorAvatar: currentUserAvatar,
            timestamp: new Date(),
            content: trimmed,
            image: selectedImage || undefined,
            reactions: [],
            reactionCounts: {},
            comments: [],
            shares: 0,
            isLikedByCurrentUser: false,
        };
        addPost(newPost);
        setContent('');
        setSelectedImage(null);
        setIsComposing(false);
    };
    const isDisabled = !content.trim();
    const mockImageUrl = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop';
    return (_jsxs("div", { className: "bg-white rounded-lg shadow-sm mb-4 border border-gray-300", children: [_jsx("div", { className: "p-4 border-b border-gray-200", children: _jsxs("div", { className: "flex gap-3 items-center", children: [_jsx("img", { src: currentUserAvatar, alt: currentUserName, className: "w-10 h-10 rounded-full object-cover flex-shrink-0" }), _jsxs("button", { onClick: () => setIsComposing(true), className: "flex-1 px-4 py-2 bg-facebook-light rounded-full text-left text-gray-600 hover:bg-gray-300 transition-colors text-sm font-normal", "aria-label": "Create post", children: ["What's on your mind, ", currentUserName, "?"] })] }) }), _jsxs("div", { className: "px-4 py-2 flex gap-2 border-t border-gray-200", children: [_jsxs("button", { className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-700 text-sm font-semibold", title: "Add photo/video", "aria-label": "Add photo or video", children: [_jsx(Image, { size: 18, className: "text-red-500" }), "Photo/Video"] }), _jsxs("button", { className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-700 text-sm font-semibold", title: "Add emoji", "aria-label": "Add emoji", children: [_jsx(Smile, { size: 18, className: "text-yellow-500" }), "Feeling/Activity"] }), _jsxs("button", { className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-700 text-sm font-semibold", title: "Add location", "aria-label": "Add location", children: [_jsx(MapPin, { size: 18, className: "text-green-500" }), "Location"] })] }), isComposing && (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40", onClick: () => setIsComposing(false), role: "dialog", "aria-modal": "true", "aria-labelledby": "composer-title", children: _jsxs("div", { className: "bg-white rounded-lg shadow-2xl w-96 max-w-[90%] max-h-[90vh] overflow-y-auto", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "sticky top-0 bg-white p-4 border-b border-gray-300 flex items-center justify-between", children: [_jsx("h2", { id: "composer-title", className: "text-xl font-bold", children: "Create Post" }), _jsx("button", { onClick: () => {
                                        setIsComposing(false);
                                        setContent('');
                                        setSelectedImage(null);
                                    }, className: "text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-colors", "aria-label": "Close composer", title: "Close", children: "\u2715" })] }), _jsxs("div", { className: "p-4 flex items-center gap-3 border-b border-gray-200", children: [_jsx("img", { src: currentUserAvatar, alt: currentUserName, className: "w-10 h-10 rounded-full object-cover" }), _jsxs("div", { children: [_jsx("h3", { className: "font-bold", children: currentUserName }), _jsxs("select", { className: "text-xs bg-facebook-light px-2 py-1 rounded mt-1 outline-none cursor-pointer", "aria-label": "Privacy setting", children: [_jsx("option", { children: "Public" }), _jsx("option", { children: "Friends" }), _jsx("option", { children: "Only Me" })] })] })] }), _jsxs("div", { className: "p-4", children: [_jsx("textarea", { autoFocus: true, value: content, onChange: (e) => setContent(e.target.value), placeholder: `What's on your mind, ${currentUserName}?`, className: "w-full text-xl outline-none resize-none min-h-32 placeholder-gray-500", "aria-label": "Post content", maxLength: 5000 }), _jsxs("p", { className: "text-xs text-gray-500 text-right mt-1", children: [content.length, "/5000"] })] }), selectedImage && (_jsxs("div", { className: "px-4 pb-4 relative", children: [_jsx("img", { src: selectedImage, alt: "Preview", className: "w-full rounded-lg max-h-64 object-cover" }), _jsx("button", { onClick: () => setSelectedImage(null), className: "absolute top-6 right-6 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors", "aria-label": "Remove image", title: "Remove", children: "\u2715" })] })), _jsxs("div", { className: "px-4 py-3 space-y-3 border-t border-gray-200", children: [_jsxs("div", { className: "flex gap-2", children: [_jsxs("button", { onClick: () => setSelectedImage(mockImageUrl), disabled: selectedImage !== null, className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-700 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed", title: "Add photo", "aria-label": "Add photo", children: [_jsx(Image, { size: 18 }), "Photo/Video"] }), _jsx("button", { className: "flex-1 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100 transition-colors text-gray-700 text-sm font-semibold", title: "Add tag", "aria-label": "Tag people", children: "\uD83D\uDC65 Tag" })] }), _jsx("button", { onClick: handleSubmit, disabled: isDisabled, className: "w-full py-2 bg-facebook-primary text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors", "aria-label": "Post", children: "Post" })] })] }) }))] }));
};
