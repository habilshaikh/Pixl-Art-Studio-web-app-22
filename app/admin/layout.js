'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { checkAuth } from '../lib/auth';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  
  useEffect(() => {
    if (pathname === '/admin/login') return;
    
    if (!checkAuth()) {
      router.push('/admin/login');
    }
  }, [pathname, router]);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <button className="bg-red-500 text-white px-4 py-2 rounded">
            Logout
          </button>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto p-4">{children}</main>
    </div>
  );
}