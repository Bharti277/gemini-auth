'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/context/AuthContext';

const Layout = ({ children }: { children: ReactNode }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="bg-white dark:bg-gray-800 shadow">
        <nav className="container mx-auto p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Todo App</h1>
          {user && (
            <div className="flex items-center gap-4">
              <span>{user.email}</span>
              <button onClick={logout} className="bg-red-500 text-white p-2 rounded">
                Logout
              </button>
            </div>
          )}
        </nav>
      </header>
      <main className="container mx-auto p-4">
        {children}
      </main>
    </div>
  );
};

export default Layout;