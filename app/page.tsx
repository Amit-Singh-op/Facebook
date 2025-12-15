'use client';

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { mockPosts } from '@/mocks/data';

const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="text-center py-8">
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-2">
            Welcome to SocialApp
          </h1>
          <p className="text-[hsl(var(--muted-foreground))]">
            Connect with friends, share your thoughts, and explore what's happening around you.
          </p>
        </div>

        {/* Sample Post Feed */}
        <div className="space-y-6">
          <div className="bg-[hsl(var(--card))] rounded-lg border border-[hsl(var(--border))] p-6">
            <h2 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-4">
              Latest Posts
            </h2>
            <div className="space-y-4">
              {mockPosts.slice(0, 3).map((post) => (
                <div key={post.id} className="border-b border-[hsl(var(--border))] last:border-b-0 pb-4 last:pb-0">
                  <div className="flex items-center space-x-3 mb-3">
                    <img
                      src={post.user.avatar}
                      alt={post.user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium text-[hsl(var(--foreground))]">
                          {post.user.name}
                        </h3>
                        {post.user.isVerified && (
                          <svg
                            className="w-4 h-4 text-[hsl(var(--primary-blue))]"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <p className="text-sm text-[hsl(var(--muted-foreground))]">
                        @{post.user.username} • {new Date(post.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-[hsl(var(--foreground))] mb-3">
                    {post.content}
                  </p>
                  
                  {post.image && (
                    <img
                      src={post.image}
                      alt="Post content"
                      className="w-full rounded-lg mb-3"
                    />
                  )}
                  
                  <div className="flex items-center space-x-6 text-sm text-[hsl(var(--muted-foreground))]">
                    <button className="flex items-center space-x-2 hover:text-[hsl(var(--primary-blue))]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>{post.likesCount}</span>
                    </button>
                    <button className="flex items-center space-x-2 hover:text-[hsl(var(--primary-blue))]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span>{post.commentsCount}</span>
                    </button>
                    <button className="flex items-center space-x-2 hover:text-[hsl(var(--primary-blue))]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      <span>{post.sharesCount}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Section */}
        <div className="bg-[hsl(var(--card))] rounded-lg border border-[hsl(var(--border))] p-6 text-center">
          <h2 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-2">
            🏗️ Foundation Complete
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mb-4">
            The modern React/Next.js foundation is ready with:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex flex-col items-center p-3 bg-[hsl(var(--muted))] rounded-lg">
              <span className="text-2xl mb-1">⚡</span>
              <span className="text-[hsl(var(--foreground))] font-medium">Next.js 13+</span>
              <span className="text-[hsl(var(--muted-foreground))]">App Router</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-[hsl(var(--muted))] rounded-lg">
              <span className="text-2xl mb-1">🔷</span>
              <span className="text-[hsl(var(--foreground))] font-medium">TypeScript</span>
              <span className="text-[hsl(var(--muted-foreground))]">Type Safety</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-[hsl(var(--muted))] rounded-lg">
              <span className="text-2xl mb-1">🎨</span>
              <span className="text-[hsl(var(--foreground))] font-medium">Tailwind CSS</span>
              <span className="text-[hsl(var(--muted-foreground))]">Design System</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-[hsl(var(--muted))] rounded-lg">
              <span className="text-2xl mb-1">🧪</span>
              <span className="text-[hsl(var(--foreground))] font-medium">Jest + RTL</span>
              <span className="text-[hsl(var(--muted-foreground))]">Testing</span>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default HomePage;