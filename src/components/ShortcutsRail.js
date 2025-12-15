import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Users, Flame, Flag, Calendar, Bookmark } from 'lucide-react';
const iconMap = {
    Users: _jsx(Users, { size: 20 }),
    Users2: _jsx(Users, { size: 20 }),
    Flag: _jsx(Flag, { size: 20 }),
    Calendar: _jsx(Calendar, { size: 20 }),
    Bookmark: _jsx(Bookmark, { size: 20 }),
};
export const ShortcutsRail = ({ shortcuts }) => {
    return (_jsxs("div", { className: "bg-white rounded-lg shadow-sm border border-gray-300 overflow-hidden", children: [_jsx("div", { className: "p-4 border-b border-gray-200", children: _jsx("h3", { className: "font-bold text-sm", children: "Shortcuts" }) }), _jsx("div", { className: "space-y-1 p-2", children: shortcuts.map((shortcut) => (_jsxs("button", { className: "w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-left text-sm font-semibold text-gray-700", "aria-label": shortcut.title, title: shortcut.title, children: [_jsx("div", { className: "text-facebook-primary flex-shrink-0", children: iconMap[shortcut.icon] || _jsx(Flame, { size: 20 }) }), _jsx("span", { children: shortcut.title })] }, shortcut.id))) })] }));
};
