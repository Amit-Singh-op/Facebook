import React from 'react';
import TopNav from '@/components/layout/TopNav';
import LeftRail from '@/components/layout/LeftRail';
import RightRail from '@/components/layout/RightRail';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <TopNav />
      
      <div className="flex">
        <LeftRail />
        
        <main className="flex-1 lg:ml-64 xl:mr-80">
          <div className="container max-w-2xl py-6">
            {children}
          </div>
        </main>
        
        <RightRail />
      </div>
    </div>
  );
};

export default MainLayout;