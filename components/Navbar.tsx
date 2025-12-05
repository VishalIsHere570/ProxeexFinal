import React from 'react';
import { Menu, Search, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-navy-900/90 backdrop-blur-md border-b border-gray-200 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-black tracking-tight select-none">
            <span className="text-[#818cf8]">Proxee</span>
            <span className="text-[#6366f1]">X</span>
            <span className="text-gray-900 dark:text-white">Zone</span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 text-gray-600 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="p-2 text-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors">
            <Search size={20} />
          </button>
        </div>
      </div>
      
      {/* Breadcrumb strip similar to screenshot */}
      <div className="bg-gray-100 dark:bg-navy-800 text-xs text-gray-500 dark:text-gray-400 py-1 px-4 border-b border-gray-200 dark:border-white/5 overflow-x-auto whitespace-nowrap transition-colors duration-300">
        <div className="max-w-4xl mx-auto flex gap-2">
          <span>Home</span>
          <span>&gt;</span>
          <span>Free Fire</span>
          <span>&gt;</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">Astute Proxy Server Download</span>
        </div>
      </div>
    </nav>
  );
};