'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, // Added for Home
  Activity,        // Used for Diagnostics
  ClipboardCheck,
  Shield,
  Utensils,
  FlaskConical,
  Calendar,
  FileText,
  ShoppingBag,
  Wallet,
  Puzzle,
  Phone,
  Plus,
  ChevronLeft,
  ChevronRight,
  Heart
} from 'lucide-react';

// Type definition for navigation items
type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
};

const navItems: NavItem[] = [
  { label: 'Home', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Diagnostics', href: '/diagnostics', icon: Activity }, // Added Diagnostics Item
  { label: 'Checkup', href: '/checkup', icon: ClipboardCheck },
  { label: 'Care Program', href: '/care-program', icon: Shield },
  { label: 'Dietary Directions', href: '/dietary-directions', icon: Utensils },
  { label: 'Book Compounder', href: '/book-compounder', icon: FlaskConical },
  { label: 'Schedule Appointment', href: '/schedule-appointment', icon: Calendar },
  { label: 'Prescriptions', href: '/prescriptions', icon: FileText },
  { label: 'Order Medicine', href: '/order-medicine', icon: ShoppingBag },
  { label: 'Call Ambulance', href: '/call-ambulance', icon: Phone },
  { label: 'Finances', href: '/finances', icon: Wallet },
  { label: 'Integrations', href: '/integrations', icon: Puzzle },
];

interface SideNavProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export default function SideNav({ isCollapsed, toggleSidebar }: SideNavProps) {
  const pathname = usePathname();

  return (
    <aside 
      className={`
        fixed left-0 top-0 h-screen bg-white border-r border-gray-100 font-sans transition-all duration-300 z-50
        ${isCollapsed ? 'w-[80px]' : 'w-[280px]'}
      `}
    >
      {/* --- Toggle Button --- */}
      <button 
        onClick={toggleSidebar}
        className="absolute -right-3 top-9 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:bg-gray-50 z-50 text-gray-500"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* --- Header Section --- */}
      <div className={`flex items-center gap-3 py-8 ${isCollapsed ? 'justify-center px-0' : 'px-6'}`}>
        <Link 
            href="/" 
            className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-[#004e89] shadow-sm hover:opacity-90 transition-opacity"
          >
            <Heart className="text-white w-6 h-6 stroke-[4px]" />
          </Link>
        
        {!isCollapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="text-lg font-bold text-gray-900 leading-tight">Health IQ</h1>
          </div>
        )}
      </div>

      {/* --- Navigation Menu --- */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-4 space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          // Check if the current path matches the link href
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              title={isCollapsed ? item.label : ''}
              className={`
                w-full flex items-center gap-3 py-3 rounded-lg text-sm font-medium transition-colors
                ${isCollapsed ? 'justify-center px-0' : 'px-4'}
                ${
                  isActive
                    ? 'bg-blue-50 text-[#004e89]'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <item.icon
                className={`flex-shrink-0 w-5 h-5 ${isActive ? 'text-[#004e89]' : 'text-gray-400'}`}
                strokeWidth={2}
              />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* --- Footer Spacer --- */}
      <div className="p-4 mt-auto"></div>
    </aside>
  );
}