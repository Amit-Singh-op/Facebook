import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Feed } from './components/Feed';
import { RightRail } from './components/RightRail';
import { mockUsers, mockStories, mockShortcuts } from './data/mockUsers';
function App() {
    const currentUser = mockUsers['current'];
    return (_jsxs("div", { className: "min-h-screen bg-facebook-light", children: [_jsx(Header, { userAvatar: currentUser.avatar }), _jsxs("div", { className: "flex", children: [_jsx(Sidebar, { userName: currentUser.name, userAvatar: currentUser.avatar }), _jsx(Feed, {}), _jsx(RightRail, { stories: mockStories, shortcuts: mockShortcuts })] })] }));
}
export default App;
