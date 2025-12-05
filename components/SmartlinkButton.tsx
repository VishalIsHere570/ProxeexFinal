import React, { useEffect, useState, useRef } from 'react';
import { ExternalLink, Zap } from 'lucide-react';

export const SmartlinkButton: React.FC = () => {
  // Smartlink URL
  const URL = "https://zoologicalmanufacture.com/f630wqc13?key=8f44a3d53d4e1de8344dfc0f3d7b8b64";
  const [fakeProgress, setFakeProgress] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Fake loading loop 0 -> 100
  useEffect(() => {
    const interval = setInterval(() => {
      setFakeProgress(prev => {
        if (prev >= 100) return 0;
        return prev + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Aggressive Auto-Focus every 5 seconds
  useEffect(() => {
    const focusInterval = setInterval(() => {
        if (buttonRef.current) {
            buttonRef.current.focus();
        }
    }, 5000);
    return () => clearInterval(focusInterval);
  }, []);

  // Open link
  const handleClick = () => {
    window.open(URL, '_blank');
  };

  return (
    <div className="w-full my-6 px-2">
      <style>
        {`
          @keyframes aggro-pulse {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
            50% { transform: scale(1.02); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
          }
          .animate-aggro {
            animation: aggro-pulse 3s infinite;
          }
        `}
      </style>

      <div className="text-center mb-2 text-xs font-bold text-red-500 animate-pulse">
        ⚠️ HIGH SPEED SERVER AVAILABLE
      </div>

      <button
        ref={buttonRef}
        onClick={handleClick}
        className="relative w-full overflow-hidden rounded-xl bg-red-600 hover:bg-red-700 text-white p-0 shadow-xl animate-aggro transition-colors group focus:ring-4 focus:ring-yellow-400 focus:outline-none"
      >
        {/* Fake Progress Bar Background */}
        <div 
          className="absolute top-0 left-0 h-full bg-red-800 opacity-30 transition-all duration-100 ease-linear"
          style={{ width: `${fakeProgress}%` }}
        ></div>

        <div className="relative z-10 py-4 px-6 flex items-center justify-center gap-3">
            <Zap className="fill-yellow-300 text-yellow-300 group-hover:scale-110 transition-transform" size={24} />
            <div className="flex flex-col items-start">
                <span className="text-lg font-black uppercase tracking-tight leading-none">Access Premium Server</span>
                <span className="text-[10px] text-red-100 font-medium">Click here to verify connection</span>
            </div>
            <ExternalLink size={20} className="opacity-80 group-hover:translate-x-1 transition-transform" />
        </div>

        {/* Shine Effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-20"></div>
      </button>
    </div>
  );
};