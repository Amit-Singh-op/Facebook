import React from 'react';
import { StoriesRail } from './StoriesRail';
import { ShortcutsRail } from './ShortcutsRail';

interface Story {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  image: string;
  hasViewed: boolean;
}

interface Shortcut {
  id: string;
  title: string;
  icon: string;
}

interface RightRailProps {
  stories: Story[];
  shortcuts: Shortcut[];
}

export const RightRail: React.FC<RightRailProps> = ({ stories, shortcuts }) => {
  return (
    <aside className="hidden lg:block w-80 fixed right-0 top-0 h-screen overflow-y-auto pt-20 px-4 space-y-6 pb-8">
      <StoriesRail stories={stories} />
      <ShortcutsRail shortcuts={shortcuts} />

      {/* Sponsored Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-300 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-bold text-sm">Sponsored</h3>
        </div>
        <div className="space-y-3 p-3">
          {[
            { title: 'Great Products', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop' },
            { title: 'New Arrivals', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&h=200&fit=crop' },
          ].map((item, idx) => (
            <button
              key={idx}
              className="w-full text-left rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
              aria-label={item.title}
              title={item.title}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-24 object-cover rounded-lg mb-2"
              />
              <p className="text-xs font-semibold text-gray-700">{item.title}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-600 space-y-2">
        <div className="flex flex-wrap gap-1">
          {['Privacy', 'Terms', 'Advertising', 'Cookies', 'Help'].map((item) => (
            <button
              key={item}
              className="hover:underline"
              aria-label={item}
              title={item}
            >
              {item}
            </button>
          ))}
        </div>
        <p>&copy; 2024 Facebook Feed</p>
      </div>
    </aside>
  );
};
