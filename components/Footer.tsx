import React from 'react';
import { Facebook, Instagram, Send, Youtube, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-12 bg-white dark:bg-navy-900 pt-8 pb-20 md:pb-8 border-t border-gray-200 dark:border-white/10 relative transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 text-center">
        
        {/* Social Plugin Section */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">Social Plugin</h3>
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button className="flex items-center justify-center gap-2 bg-[#1877F2] text-white py-2 px-4 rounded font-bold hover:opacity-90 transition">
              <Facebook size={18} /> Facebook
            </button>
            <button className="flex items-center justify-center gap-2 bg-[#0088cc] text-white py-2 px-4 rounded font-bold hover:opacity-90 transition">
              <Send size={18} /> Telegram
            </button>
            <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded font-bold hover:opacity-90 transition">
              <Instagram size={18} /> Instagram
            </button>
            <button className="flex items-center justify-center gap-2 bg-[#FF0000] text-white py-2 px-4 rounded font-bold hover:opacity-90 transition">
              <Youtube size={18} /> Youtube
            </button>
          </div>
        </div>

        {/* Footer Branding */}
        <div className="mb-6">
          <div className="text-3xl font-black tracking-tight mb-2">
            <span className="text-[#818cf8]">Proxee</span>
            <span className="text-[#6366f1]">X</span>
            <span className="text-gray-900 dark:text-white">Zone</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Explore gaming tips & tricks, resources and more right here!
          </p>
        </div>

        {/* Social Icons Mini */}
        <div className="flex justify-center gap-6 text-gray-500 dark:text-gray-400 mb-8">
          <Facebook size={20} className="hover:text-gray-900 dark:hover:text-white cursor-pointer" />
          <Youtube size={20} className="hover:text-gray-900 dark:hover:text-white cursor-pointer" />
          <Instagram size={20} className="hover:text-gray-900 dark:hover:text-white cursor-pointer" />
          <Send size={20} className="hover:text-gray-900 dark:hover:text-white cursor-pointer" />
        </div>

        {/* Links & Copyright */}
        <div className="border-t border-gray-200 dark:border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Home</a>
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">About</a>
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Contact us</a>
            <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Privacy Policy</a>
          </div>
          <div>
            © All Right Reserved Copyright © ProxeeXZone
          </div>
        </div>
      </div>

      {/* Floating Scroll Top Button */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-4 right-4 bg-brand-blue p-3 rounded-lg shadow-lg hover:bg-blue-600 transition z-50 text-white"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};