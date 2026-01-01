'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { status } = useSession(); // 'authenticated' | 'unauthenticated' | 'loading'
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      // If not logged in, redirect to home
      router.push('/');
    }
  }, [status, router]);

  // Show loading spinner while checking session
  if (status === 'loading') {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#F8F9FC]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#004e89]"></div>
          <p className="text-sm text-gray-500 font-medium animate-pulse">Verifying Session...</p>
        </div>
      </div>
    );
  }

  // If unauthenticated, return null (the useEffect will handle redirect)
  if (status === 'unauthenticated') return null;

  // If authenticated, render the protected content
  return <>{children}</>;
}