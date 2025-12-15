import React from 'react';
import { mockUsers } from '@/mocks/data';

const RightRail: React.FC = () => {
  const onlineUsers = mockUsers.slice(0, 4);

  return (
    <aside className="hidden xl:block w-80 fixed right-0 top-14 h-[calc(100vh-3.5rem)] border-l border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-y-auto">
      <div className="p-4">
        {/* Online Friends */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-3">
            Online Friends
          </h3>
          <div className="space-y-3">
            {onlineUsers.map((user) => (
              <div key={user.id} className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[hsl(var(--background))] rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[hsl(var(--foreground))] truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">
                    Active now
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Friend Requests */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-3">
            Friend Requests
          </h3>
          <div className="space-y-3">
            {mockUsers.slice(1, 3).map((user) => (
              <div key={user.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-[hsl(var(--muted))]">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[hsl(var(--foreground))] truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">
                    2 mutual friends
                  </p>
                </div>
                <div className="flex space-x-1">
                  <button className="p-1 bg-[hsl(var(--primary-blue))] text-white rounded text-xs hover:bg-[hsl(var(--primary-blue-hover))]">
                    ✓
                  </button>
                  <button className="p-1 bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] rounded text-xs hover:bg-[hsl(var(--accent))]">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-3">
            People You May Know
          </h3>
          <div className="space-y-3">
            {mockUsers.slice(3, 5).map((user) => (
              <div key={user.id} className="p-2 rounded-lg hover:bg-[hsl(var(--muted))]">
                <div className="flex items-center space-x-3 mb-2">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[hsl(var(--foreground))] truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      {user.followerCount} followers
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] mb-2 line-clamp-2">
                  {user.bio}
                </p>
                <button className="w-full text-xs py-1.5 bg-[hsl(var(--primary-blue))] text-white rounded hover:bg-[hsl(var(--primary-blue-hover))]">
                  Add Friend
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-3">
            Recent Activity
          </h3>
          <div className="space-y-2 text-xs text-[hsl(var(--muted-foreground))]">
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-[hsl(var(--primary-blue))] rounded-full mt-1.5"></div>
              <p>Sarah Wilson started following you</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-[hsl(var(--success))] rounded-full mt-1.5"></div>
              <p>Your post received 50 likes</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-[hsl(var(--warning))] rounded-full mt-1.5"></div>
              <p>New comment on your photo</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-[hsl(var(--primary-blue))] rounded-full mt-1.5"></div>
              <p>David Brown shared a post</p>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="pt-4 border-t border-[hsl(var(--border))]">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[hsl(var(--muted-foreground))]">
            <a href="#" className="hover:text-[hsl(var(--foreground))]">About</a>
            <a href="#" className="hover:text-[hsl(var(--foreground))]">Privacy</a>
            <a href="#" className="hover:text-[hsl(var(--foreground))]">Terms</a>
            <a href="#" className="hover:text-[hsl(var(--foreground))]">Help</a>
          </div>
          <p className="text-xs text-[hsl(var(--muted-foreground))] mt-2">
            © 2024 SocialApp
          </p>
        </div>
      </div>
    </aside>
  );
};

export default RightRail;