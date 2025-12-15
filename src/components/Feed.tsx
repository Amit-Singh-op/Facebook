import React, { useEffect } from 'react';
import { PostComposer } from './PostComposer';
import { PostCard } from './PostCard';
import { StoriesRail } from './StoriesRail';
import { ShortcutsRail } from './ShortcutsRail';
import { useFeedStore } from '../store/feedStore';
import { mockUsers, mockStories, mockShortcuts } from '../data/mockUsers';

export const Feed: React.FC = () => {
  const { posts, loading, getPosts } = useFeedStore();
  const currentUser = mockUsers['current'];

  useEffect(() => {
    getPosts();
  }, [getPosts]);

  return (
    <main className="flex-1 lg:ml-64 lg:mr-80 pt-20 pb-8">
      <div className="max-w-2xl mx-auto px-4 space-y-4">
        {/* Post Composer */}
        <PostComposer
          currentUserName={currentUser.name}
          currentUserAvatar={currentUser.avatar}
        />

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-facebook-primary mb-4" />
              <p className="text-gray-600">Loading feed...</p>
            </div>
          </div>
        )}

        {/* Posts Feed */}
        {!loading && posts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-300 p-8 text-center">
            <p className="text-gray-600 text-sm">No posts yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                currentUserAvatar={currentUser.avatar}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
