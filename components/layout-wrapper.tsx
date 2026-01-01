'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import SideNav from './sidenav'; 
import AuthGuard from './auth-guard';
import UserWidget from './user-widget'; // <--- Import the new widget

const publicRoutes = [
  '/', 
  '/detection', 
  '/body-systems', 
  '/find-doctors', 
  '/journals',
  '/privacy',
  '/terms',
  '/hipaa',
  '/disclaimer'
];

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const isPublicPage = publicRoutes.includes(pathname);

  // --- SCENARIO 1: Public Page ---
  if (isPublicPage) {
    return (
      <div className="min-h-screen bg-background font-sans">
        {children}
      </div>
    );
  }

  // --- SCENARIO 2: Protected Page ---
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-[#F8F9FC]">
        {/* 1. Sidebar */}
        <SideNav 
          isCollapsed={isSidebarCollapsed} 
          toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
        />

        {/* 2. The New Floating User Widget */}
        <UserWidget /> 

        {/* 3. Main Content */}
        <main 
          className={`
            flex-1 transition-all duration-300 ease-in-out
            ${isSidebarCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
          `}
        >
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}