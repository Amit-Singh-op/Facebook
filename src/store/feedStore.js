import { create } from 'zustand';
import { mockPosts } from '../data/mockPosts';
export const useFeedStore = create((set) => ({
    posts: [],
    loading: false,
    error: null,
    getPosts: () => {
        set({ loading: true });
        // Simulate API call
        setTimeout(() => {
            set({ posts: mockPosts, loading: false });
        }, 300);
    },
    addPost: (post) => {
        set((state) => ({
            posts: [post, ...state.posts],
        }));
    },
    updatePost: (postId, updates) => {
        set((state) => ({
            posts: state.posts.map((post) => post.id === postId ? { ...post, ...updates } : post),
        }));
    },
    toggleReaction: (postId, reactionType) => {
        set((state) => ({
            posts: state.posts.map((post) => {
                if (post.id !== postId)
                    return post;
                const isCurrentlyLiked = post.isLikedByCurrentUser;
                const reactionIndex = post.reactions.findIndex((r) => r.type === reactionType);
                const newReactions = [...post.reactions];
                const newReactionCounts = { ...post.reactionCounts };
                if (reactionIndex !== -1) {
                    if (isCurrentlyLiked && reactionType === 'like') {
                        // Remove the like
                        newReactions[reactionIndex] = {
                            ...newReactions[reactionIndex],
                            count: Math.max(0, newReactions[reactionIndex].count - 1),
                            currentUserReacted: false,
                        };
                        newReactionCounts.like = Math.max(0, newReactionCounts.like - 1);
                    }
                    else {
                        // Add the like
                        newReactions[reactionIndex] = {
                            ...newReactions[reactionIndex],
                            count: newReactions[reactionIndex].count + 1,
                            currentUserReacted: true,
                        };
                        newReactionCounts[reactionType] = (newReactionCounts[reactionType] || 0) + 1;
                    }
                }
                else if (!isCurrentlyLiked) {
                    newReactions.push({
                        type: reactionType,
                        count: 1,
                        currentUserReacted: true,
                    });
                    newReactionCounts[reactionType] = 1;
                }
                return {
                    ...post,
                    reactions: newReactions,
                    reactionCounts: newReactionCounts,
                    isLikedByCurrentUser: reactionType === 'like' ? !isCurrentlyLiked : post.isLikedByCurrentUser,
                };
            }),
        }));
    },
    toggleCommentReaction: (postId, commentId, reactionType) => {
        set((state) => ({
            posts: state.posts.map((post) => {
                if (post.id !== postId)
                    return post;
                const updateCommentReaction = (comments) => {
                    return comments.map((comment) => {
                        if (comment.id === commentId) {
                            const currentCount = comment.reactions[reactionType] || 0;
                            return {
                                ...comment,
                                reactions: {
                                    ...comment.reactions,
                                    [reactionType]: comment.isLikedByCurrentUser && reactionType === 'like'
                                        ? Math.max(0, currentCount - 1)
                                        : currentCount + 1,
                                },
                                isLikedByCurrentUser: reactionType === 'like' ? !comment.isLikedByCurrentUser : comment.isLikedByCurrentUser,
                            };
                        }
                        return {
                            ...comment,
                            replies: updateCommentReaction(comment.replies),
                        };
                    });
                };
                return {
                    ...post,
                    comments: updateCommentReaction(post.comments),
                };
            }),
        }));
    },
    addComment: (postId, comment) => {
        set((state) => ({
            posts: state.posts.map((post) => {
                if (post.id !== postId)
                    return post;
                return {
                    ...post,
                    comments: [...post.comments, comment],
                };
            }),
        }));
    },
    addReply: (postId, commentId, reply) => {
        set((state) => ({
            posts: state.posts.map((post) => {
                if (post.id !== postId)
                    return post;
                const addReplyToComments = (comments) => {
                    return comments.map((comment) => {
                        if (comment.id === commentId) {
                            return {
                                ...comment,
                                replies: [...comment.replies, reply],
                            };
                        }
                        return {
                            ...comment,
                            replies: addReplyToComments(comment.replies),
                        };
                    });
                };
                return {
                    ...post,
                    comments: addReplyToComments(post.comments),
                };
            }),
        }));
    },
    updateComment: (postId, commentId, updates) => {
        set((state) => ({
            posts: state.posts.map((post) => {
                if (post.id !== postId)
                    return post;
                const updateComments = (comments) => {
                    return comments.map((comment) => {
                        if (comment.id === commentId) {
                            return { ...comment, ...updates };
                        }
                        return {
                            ...comment,
                            replies: updateComments(comment.replies),
                        };
                    });
                };
                return {
                    ...post,
                    comments: updateComments(post.comments),
                };
            }),
        }));
    },
    sharePost: (postId) => {
        set((state) => ({
            posts: state.posts.map((post) => post.id === postId ? { ...post, shares: post.shares + 1 } : post),
        }));
    },
}));
