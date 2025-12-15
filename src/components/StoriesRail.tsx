import React from 'react';
import { Plus } from 'lucide-react';

interface Story {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  image: string;
  hasViewed: boolean;
}

interface StoriesRailProps {
  stories: Story[];
}

export const StoriesRail: React.FC<StoriesRailProps> = ({ stories }) => {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-300 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-bold text-sm">Stories</h3>
        </div>
        <div className="flex overflow-x-auto gap-2 p-3 scroll-smooth">
          {/* Add Story Button */}
          <button
            className="flex-shrink-0 w-32 h-48 rounded-lg bg-gradient-to-b from-gray-200 to-gray-100 flex flex-col items-center justify-center hover:opacity-80 transition-opacity border-2 border-gray-300"
            aria-label="Add your story"
            title="Add story"
          >
            <div className="w-10 h-10 bg-facebook-primary text-white rounded-full flex items-center justify-center mb-2">
              <Plus size={24} />
            </div>
            <span className="text-xs font-semibold text-gray-700">Your Story</span>
          </button>

          {/* Stories */}
          {stories.map((story) => (
            <button
              key={story.id}
              className={`flex-shrink-0 w-32 h-48 rounded-lg overflow-hidden relative hover:opacity-90 transition-opacity border-2 ${
                story.hasViewed ? 'border-gray-400' : 'border-facebook-primary'
              }`}
              style={{
                backgroundImage: `url(${story.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              aria-label={`View ${story.userName}'s story`}
              title={story.userName}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40" />

              {/* Avatar */}
              <div
                className={`absolute top-2 left-2 w-8 h-8 rounded-full border-2 flex-shrink-0 ${
                  story.hasViewed ? 'border-gray-500' : 'border-facebook-primary'
                }`}
              >
                <img
                  src={story.avatar}
                  alt={story.userName}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Username */}
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-xs font-semibold text-white truncate">{story.userName}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
