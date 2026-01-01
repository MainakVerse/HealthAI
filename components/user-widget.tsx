'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { LogOut, Home, Activity, User as UserIcon } from 'lucide-react';

export default function UserWidget() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Don't render anything if no user is logged in
  if (!session?.user) return null;

  return (
    <div className="fixed top-6 right-6 z-[60]" ref={dropdownRef}>
      
      {/* --- Trigger Button (Avatar) --- */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg hover:shadow-xl transition-shadow focus:outline-none focus:ring-2 focus:ring-[#004e89] focus:ring-offset-2"
      >
        {session.user.image ? (
          <Image 
            src={session.user.image} 
            alt="User" 
            fill 
            className="object-cover" 
          />
        ) : (
          <div className="w-full h-full bg-[#004e89] flex items-center justify-center text-white font-bold text-lg">
            {session.user.name?.charAt(0) || <UserIcon size={20} />}
          </div>
        )}
      </button>

      {/* --- Standard Dropdown Menu --- */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200 origin-top-right">
           
           {/* User Info Header */}
           <div className="px-4 py-3 border-b border-gray-50 mb-1">
              <p className="text-sm font-bold text-gray-900 truncate">{session.user.name}</p>
              <p className="text-xs text-gray-500 truncate">{session.user.email}</p>
           </div>

           {/* Navigation Links */}
           <div className="px-2">
              <Link 
                href="/" 
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-[#004e89] rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                 <Home size={16} />
                 Home Page
              </Link>
              <Link 
                href="/detection" 
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-[#004e89] rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                 <Activity size={16} />
                 Health Detections
              </Link>
           </div>

           <div className="border-t border-gray-50 my-1 mx-2"></div>

           {/* Logout Button */}
           <div className="px-2 pb-1">
             <button 
               onClick={() => signOut({ callbackUrl: '/' })}
               className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left"
             >
                <LogOut size={16} /> 
                Sign Out
             </button>
           </div>
        </div>
      )}
    </div>
  );
}