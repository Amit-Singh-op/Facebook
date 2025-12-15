import React from 'react';
import { User, Home, Tv, Users, MessageSquare } from 'lucide-react';

interface SidebarProps {
  userName: string;
  userAvatar: string;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'friends', label: 'Friends', icon: Users },
  { id: 'watch', label: 'Watch', icon: Tv },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
];

export const Sidebar: React.FC<SidebarProps> = ({ userName, userAvatar }) => {
  return (
    <aside className="hidden lg:block w-64 fixed left-0 top-0 h-screen overflow-y-auto pt-16 px-3">
      {/* User Profile */}
      <button
        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors text-left mb-3"
        aria-label="View your profile"
        title="Profile"
      >
        <img
          src={userAvatar}
          alt={userName}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />
        <span className="font-semibold text-sm">{userName}</span>
      </button>

      {/* Menu Items */}
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors text-left font-semibold text-sm text-gray-700"
            aria-label={item.label}
            title={item.label}
          >
            <item.icon size={20} className="text-facebook-primary flex-shrink-0" />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Suggested Groups */}
      <div className="mt-6 pt-4 border-t border-gray-300">
        <h3 className="px-3 font-bold text-xs uppercase text-gray-600 mb-2">Suggested Groups</h3>
        <div className="space-y-2">
          {['React Developers', 'Web Design Tips', 'JavaScript Questions'].map((group) => (
            <button
              key={group}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm text-gray-700 font-semibold"
              aria-label={`Join ${group}`}
              title={group}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Suggested Friends */}
      <div className="mt-6 pt-4 border-t border-gray-300">
        <h3 className="px-3 font-bold text-xs uppercase text-gray-600 mb-2">Suggested Friends</h3>
        <div className="space-y-2">
          {['Alex Johnson', 'Taylor Smith', 'Jordan Lee'].map((friend) => (
            <button
              key={friend}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm text-gray-700 font-semibold"
              aria-label={`Add ${friend}`}
              title={friend}
            >
              {friend}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
