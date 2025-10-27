// app/page.tsx
'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const { data: session, status } = useSession();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Use setTimeout to avoid synchronous state update
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);
    
    return () => clearTimeout(timer);
  }, []);

  // Show loading state until we're sure we're on client
  if (!isClient || status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading MAFUKU...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">📚 MAFUKU</h1>
            {session ? (
              <div className="flex items-center space-x-4">
                {session.user?.image && (
                  <Image 
                    src={session.user.image} 
                    alt="Profile" 
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <span className="text-sm text-gray-700">
                  Hello, {session.user?.name}!
                </span>
                <button
                  onClick={() => signOut()}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn('google')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm"
              >
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to MAFUKU
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your world of books, connected. Track your reading, join communities, 
            and discover your next favorite book.
          </p>
          
          {session ? (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-md mx-auto">
                <h2 className="text-lg font-semibold text-green-800 mb-2">
                  🎉 Welcome to your reading journey!
                </h2>
                <p className="text-sm text-green-700">
                  You&apos;re successfully signed in as {session.user?.email}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-md border border-green-200">
                  <h3 className="text-lg font-semibold mb-2">📖 Your Library</h3>
                  <p className="text-gray-600 text-sm">
                    Start adding books to your personal collection
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">👥 Communities</h3>
                  <p className="text-gray-600 text-sm">
                    Join book clubs and discussions
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">📊 Reading Stats</h3>
                  <p className="text-gray-600 text-sm">
                    Track your reading habits and progress
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">📖 Your Library</h3>
                  <p className="text-gray-600 text-sm">
                    Track all your books in one place
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">👥 Communities</h3>
                  <p className="text-gray-600 text-sm">
                    Join book clubs and discussions
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-2">📊 Reading Stats</h3>
                  <p className="text-gray-600 text-sm">
                    See your reading habits and progress
                  </p>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl mx-auto">
                <h3 className="font-semibold text-blue-800 mb-2">Get Started</h3>
                <p className="text-sm text-blue-700">
                  Sign in with Google to start your reading journey!
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}