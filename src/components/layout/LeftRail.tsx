import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

const LeftRail: React.FC = () => {
  const { user } = useAuth();

  const menuItems = [
    { icon: '🏠', label: 'Home', href: '/', active: true },
    { icon: '👥', label: 'Friends', href: '/friends' },
    { icon: '💬', label: 'Messages', href: '/messages' },
    { icon: '📰', label: 'News Feed', href: '/feed' },
    { icon: '🎯', label: 'Explore', href: '/explore' },
    { icon: '⚙️', label: 'Settings', href: '/settings' },
  ];

  return (
    <aside className="hidden lg:block w-64 fixed left-0 top-14 h-[calc(100vh-3.5rem)] border-r border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-y-auto">
      <div className="p-4">
        {/* User Profile Summary */}
        {user && (
          <div className="mb-6 p-3 rounded-lg bg-[hsl(var(--muted))]">
            <div className="flex items-center space-x-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] text-sm">
                  {user.name}
                </p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  @{user.username}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-[hsl(var(--primary-blue))] text-white'
                  : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 text-sm text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] rounded-lg transition-colors">
              ✍️ Create Post
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] rounded-lg transition-colors">
              👤 Find Friends
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] rounded-lg transition-colors">
              📊 View Analytics
            </button>
          </div>
        </div>

        {/* Trending Topics */}
        <div className="mt-8">
          <h3 className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-3">
            Trending
          </h3>
          <div className="space-y-2">
            {['#ReactJS', '#TypeScript', '#WebDevelopment', '#AI'].map((tag) => (
              <button
                key={tag}
                className="w-full text-left px-3 py-2 text-sm text-[hsl(var(--primary-blue))] hover:bg-[hsl(var(--muted))] rounded-lg transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default LeftRail;