import React from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Feed } from './components/Feed';
import { RightRail } from './components/RightRail';
import { mockUsers, mockStories, mockShortcuts } from './data/mockUsers';

function App() {
  const currentUser = mockUsers['current'];

  return (
    <div className="min-h-screen bg-facebook-light">
      <Header userAvatar={currentUser.avatar} />

      <div className="flex">
        <Sidebar userName={currentUser.name} userAvatar={currentUser.avatar} />
        <Feed />
        <RightRail stories={mockStories} shortcuts={mockShortcuts} />
      </div>
    </div>
  );
}

export default App;
