'use client';

import React, { useState } from 'react';
import SideNav from './sidenav'; // Ensure this path matches your file structure

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8F9FC]">
      {/* Sidebar persists across routes */}
      <SideNav 
        isCollapsed={isSidebarCollapsed} 
        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
      />

      {/* Main Content Area - dynamically adjusts margin */}
      <main 
        className={`
          flex-1 transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
        `}
      >
        {/* This is where the different pages (Dashboard, Diagnostics, etc.) will load */}
        {children}
      </main>
    </div>
  );
}