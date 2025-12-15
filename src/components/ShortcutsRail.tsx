import React from 'react';
import { Users, Flame, Flag, Calendar, Bookmark } from 'lucide-react';

interface Shortcut {
  id: string;
  title: string;
  icon: string;
}

interface ShortcutsRailProps {
  shortcuts: Shortcut[];
}

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={20} />,
  Users2: <Users size={20} />,
  Flag: <Flag size={20} />,
  Calendar: <Calendar size={20} />,
  Bookmark: <Bookmark size={20} />,
};

export const ShortcutsRail: React.FC<ShortcutsRailProps> = ({ shortcuts }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-300 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-bold text-sm">Shortcuts</h3>
      </div>
      <div className="space-y-1 p-2">
        {shortcuts.map((shortcut) => (
          <button
            key={shortcut.id}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-left text-sm font-semibold text-gray-700"
            aria-label={shortcut.title}
            title={shortcut.title}
          >
            <div className="text-facebook-primary flex-shrink-0">
              {iconMap[shortcut.icon] || <Flame size={20} />}
            </div>
            <span>{shortcut.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
