import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Sidebar from '../components/layout/Sidebar';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col selection:bg-blue-500/30">
      {/* Top Navigation */}
      <Header />

      <div className="flex-1 flex max-w-[1920px] mx-auto w-full">
        {/* Persistent Desktop Sidebar */}
        <Sidebar aria-label="Desktop Side Navigation" />

        {/* Dynamic Content Area */}
        <main className="flex-1 min-w-0 p-6 md:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
          
          {/* Footer inside the main scroll area or stick to bottom? Pulsing design usually keeps it at the bottom. */}
          <div className="mt-20 pt-10 border-t border-gray-900/50">
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
