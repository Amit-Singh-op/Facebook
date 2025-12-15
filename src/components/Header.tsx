import React from 'react';
import { Search, MessageCircle, Bell, ChevronDown } from 'lucide-react';

interface HeaderProps {
  userAvatar: string;
}

export const Header: React.FC<HeaderProps> = ({ userAvatar }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-300 z-50 shadow-sm">
      <div className="h-16 px-4 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-2xl font-black text-facebook-primary flex-shrink-0">f</div>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-xs mx-4">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="Search Facebook"
              className="w-full pl-9 pr-4 py-2 bg-facebook-light rounded-full text-sm outline-none focus:ring-2 focus:ring-facebook-primary"
              aria-label="Search"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:flex"
            aria-label="Messages"
            title="Messages"
          >
            <MessageCircle size={20} className="text-gray-600" />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:flex"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={20} className="text-gray-600" />
          </button>

          {/* User Menu */}
          <button
            className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Account menu"
            title="Account"
          >
            <img
              src={userAvatar}
              alt="Your avatar"
              className="w-8 h-8 rounded-full object-cover"
            />
            <ChevronDown size={18} className="text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};
