import { create } from 'zustand';
import { Post, Comment } from '../data/mockPosts';
import { mockPosts } from '../data/mockPosts';

interface FeedState {
  posts: Post[];
  loading: boolean;
  error: string | null;

  // Posts
  addPost: (post: Post) => void;
  getPosts: () => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;

  // Reactions
  toggleReaction: (postId: string, reactionType: string) => void;
  toggleCommentReaction: (postId: string, commentId: string, reactionType: string) => void;

  // Comments
  addComment: (postId: string, comment: Comment) => void;
  addReply: (postId: string, commentId: string, reply: Comment) => void;
  updateComment: (postId: string, commentId: string, updates: Partial<Comment>) => void;

  // Share
  sharePost: (postId: string) => void;
}

export const useFeedStore = create<FeedState>((set, get) => ({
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

  addPost: (post: Post) => {
    set((state) => ({
      posts: [post, ...state.posts],
    }));
  },

  updatePost: (postId: string, updates: Partial<Post>) => {
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId ? { ...post, ...updates } : post
      ),
    }));
  },

  toggleReaction: (postId: string, reactionType: string) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id !== postId) return post;

        const isCurrentlyLiked = post.isLikedByCurrentUser;
        const reactionIndex = post.reactions.findIndex(
          (r) => r.type === (reactionType as any)
        );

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
          } else {
            // Add the like
            newReactions[reactionIndex] = {
              ...newReactions[reactionIndex],
              count: newReactions[reactionIndex].count + 1,
              currentUserReacted: true,
            };
            newReactionCounts[reactionType] = (newReactionCounts[reactionType] || 0) + 1;
          }
        } else if (!isCurrentlyLiked) {
          newReactions.push({
            type: reactionType as any,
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

  toggleCommentReaction: (postId: string, commentId: string, reactionType: string) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id !== postId) return post;

        const updateCommentReaction = (comments: Comment[]): Comment[] => {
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
                isLikedByCurrentUser:
                  reactionType === 'like' ? !comment.isLikedByCurrentUser : comment.isLikedByCurrentUser,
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

  addComment: (postId: string, comment: Comment) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: [...post.comments, comment],
        };
      }),
    }));
  },

  addReply: (postId: string, commentId: string, reply: Comment) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id !== postId) return post;

        const addReplyToComments = (comments: Comment[]): Comment[] => {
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

  updateComment: (postId: string, commentId: string, updates: Partial<Comment>) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id !== postId) return post;

        const updateComments = (comments: Comment[]): Comment[] => {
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

  sharePost: (postId: string) => {
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId ? { ...post, shares: post.shares + 1 } : post
      ),
    }));
  },
}));
