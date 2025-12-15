import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { PostComposer } from './PostComposer';
import { PostCard } from './PostCard';
import { useFeedStore } from '../store/feedStore';
import { mockUsers } from '../data/mockUsers';
export const Feed = () => {
    const { posts, loading, getPosts } = useFeedStore();
    const currentUser = mockUsers['current'];
    useEffect(() => {
        getPosts();
    }, [getPosts]);
    return (_jsx("main", { className: "flex-1 lg:ml-64 lg:mr-80 pt-20 pb-8", children: _jsxs("div", { className: "max-w-2xl mx-auto px-4 space-y-4", children: [_jsx(PostComposer, { currentUserName: currentUser.name, currentUserAvatar: currentUser.avatar }), loading && (_jsx("div", { className: "flex items-center justify-center py-8", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-facebook-primary mb-4" }), _jsx("p", { className: "text-gray-600", children: "Loading feed..." })] }) })), !loading && posts.length === 0 ? (_jsx("div", { className: "bg-white rounded-lg shadow-sm border border-gray-300 p-8 text-center", children: _jsx("p", { className: "text-gray-600 text-sm", children: "No posts yet. Create one to get started!" }) })) : (_jsx("div", { className: "space-y-4", children: posts.map((post) => (_jsx(PostCard, { post: post, currentUserAvatar: currentUser.avatar }, post.id))) }))] }) }));
};
