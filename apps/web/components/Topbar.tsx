'use client';

import { useState, useEffect } from 'react';
export function Topbar() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className='bg-yellow-50'>
  <header className="flex justify-center py-4 bg-black">
  <nav className="flex items-center justify-between w-full max-w-3xl px-6 py-3 rounded-2xl backdrop-blur-lg bg-white/5 border border-white shadow-xl drop-shadow-background">
    <h1 className="flex items-center text-2xl font-bold text-blue-300">
      <i className="fas fa-file-pdf mr-2"></i>
      PDF Insight
    </h1>
    <div className="flex space-x-6">
      <a href="#" className="text-gray-100 hover:text-blue-300 transition-colors duration-300 font-medium">
        Features
      </a>
      <a href="#" className="text-gray-100 hover:text-blue-300 transition-colors duration-300 font-medium">
        Pricing
      </a>
      <a href="#" className="text-gray-100 hover:text-blue-300 transition-colors duration-300 font-medium">
        Contact
      </a>
    </div>
  </nav>
</header>
    </div>
 

  );
}
