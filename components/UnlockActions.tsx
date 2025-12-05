import React, { useState, useEffect } from 'react';
import { Youtube, MessageCircle, Send, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { UnlockAction } from '../types';

interface UnlockActionsProps {
  onUnlockComplete: () => void;
}

// Configuration for each action: Duration in ms and URL
const ACTION_CONFIG: Record<string, { duration: number, url: string }> = {
  '1': { duration: 20000, url: 'https://youtube.com/@proxeex_zone?si=ikdsW-Ia48YgQONq' }, // 20 Seconds
  '2': { duration: 30000, url: 'https://youtu.be/BAvnDkK8Gjs?si=Tw9ISpuP_688GAzT' }, // 30 Seconds
  '3': { duration: 10000, url: 'https://t.me/PROXEEX_ZONE_YT' },     // 10 Seconds
};

export const UnlockActions: React.FC<UnlockActionsProps> = ({ onUnlockComplete }) => {
  const [actions, setActions] = useState<UnlockAction[]>([
    { id: '1', label: 'Subscribe & TurnOn Notifications', icon: 'youtube', url: '#', completed: false },
    { id: '2', label: 'Comment & Like Video', icon: 'comment', url: '#', completed: false },
    { id: '3', label: 'Join Telegram Channel', icon: 'telegram', url: '#', completed: false },
  ]);

  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  // Track start time in memory only (resets on refresh)
  const [startTime, setStartTime] = useState<number | null>(null);
  
  // Force update for timer countdown visualization
  const [, setTick] = useState(0);

  // Timer Effect
  useEffect(() => {
    if (!loadingId || startTime === null) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const duration = ACTION_CONFIG[loadingId]?.duration || 10000;

      if (elapsed >= duration) {
        // Action Completed
        const newActions = actions.map(a => a.id === loadingId ? { ...a, completed: true } : a);
        setActions(newActions);
        
        // Reset loading state
        setLoadingId(null);
        setStartTime(null);
      } else {
        // Just tick to keep UI fresh
        setTick(t => t + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [loadingId, startTime, actions]);

  const handleActionClick = (id: string) => {
    // Prevent if another action is loading
    if (loadingId !== null && loadingId !== id) return;
    
    // Prevent if already completed
    const action = actions.find(a => a.id === id);
    if (action?.completed) return;

    // Open Link in new tab
    const config = ACTION_CONFIG[id];
    if (config?.url) {
      window.open(config.url, '_blank');
    }

    // If already loading, just let them open link again, don't reset logic
    if (loadingId === id) return;

    // Start Process
    setLoadingId(id);
    setStartTime(Date.now());
  };

  const completedCount = actions.filter(a => a.completed).length;
  const progress = (completedCount / actions.length) * 100;
  const isUnlocked = completedCount === actions.length;

  return (
    <div className="bg-white dark:bg-navy-800/50 rounded-xl p-6 border border-gray-200 dark:border-white/10 shadow-lg mt-8 mb-8">
      <style>
        {`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-shimmer {
            animation: shimmer 2s infinite linear;
          }
        `}
      </style>
      <h3 className="text-center font-bold text-gray-900 dark:text-white mb-6">Complete the Actions to Unlock</h3>
      
      <div className="space-y-3 mb-6">
        {actions.map((action) => {
          const isThisLoading = loadingId === action.id;
          const isOtherLoading = loadingId !== null && loadingId !== action.id;
          
          return (
            <button
              key={action.id}
              onClick={() => handleActionClick(action.id)}
              disabled={action.completed || isOtherLoading}
              className={`w-full py-3 px-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden ${
                action.completed 
                  ? 'bg-green-600 text-white cursor-default'
                  : isOtherLoading
                    ? 'bg-gray-200 dark:bg-gray-700/50 text-gray-400 dark:text-gray-500 cursor-not-allowed opacity-50' // Disabled state
                    : action.icon === 'youtube' 
                      ? 'bg-[#C4302B] text-white hover:bg-red-700' 
                      : action.icon === 'comment'
                        ? 'bg-[#E53935] text-white hover:bg-red-600'
                        : 'bg-[#0088cc] text-white hover:bg-blue-600'
              }`}
            >
              {isThisLoading ? (
                <>
                   <Loader2 className="animate-spin" size={18} />
                   <span>Verifying...</span>
                </>
              ) : action.completed ? (
                <CheckCircle2 size={18} />
              ) : action.icon === 'youtube' ? (
                <Youtube size={18} fill="currentColor" />
              ) : action.icon === 'telegram' ? (
                <Send size={18} fill="currentColor" />
              ) : (
                <MessageCircle size={18} fill="currentColor" />
              )}
              {!isThisLoading && action.label}
            </button>
          );
        })}
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
          <span>Unlock Progress: {completedCount}/{actions.length}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-navy-900 rounded-full h-2.5 overflow-hidden relative">
          <div 
            className="bg-brand-cyan h-2.5 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(6,182,212,0.5)] relative overflow-hidden" 
            style={{ width: `${progress}%` }}
          >
            {/* Shimmer / Running Line Animation */}
            {progress > 0 && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent w-full h-full animate-shimmer"></div>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          if (isUnlocked) onUnlockComplete();
        }}
        disabled={!isUnlocked}
        className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
          isUnlocked 
            ? 'bg-brand-cyan text-navy-900 shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:scale-[1.02]' 
            : 'bg-gray-100 dark:bg-white/10 text-gray-400 dark:text-gray-500 cursor-not-allowed'
        }`}
      >
        {!isUnlocked && <Lock size={18} />}
        {isUnlocked ? 'Proceed ->' : 'Unlock Link'}
      </button>
    </div>
  );
};