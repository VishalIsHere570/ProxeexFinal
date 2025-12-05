import React, { useState, useEffect } from 'react';
import { FileText, Smartphone, TrendingUp, Star, ArrowRight, List, Loader2 } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';
import { SocialBarAd } from '../components/SocialBarAd';

interface PreparationStepProps {
  onNext: () => void;
}

export const PreparationStep: React.FC<PreparationStepProps> = ({ onNext }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("PROCESSING");
  const [isComplete, setIsComplete] = useState(false);

  // FORCE RESET OF UNLOCK & ADS ON VISIT
  useEffect(() => {
    localStorage.removeItem("unlocked");
    localStorage.removeItem("unlockTime");
    localStorage.removeItem("dismissed");
    document.cookie = "adsClosed=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }, []);

  useEffect(() => {
    const duration = 10000; // 10 seconds
    const intervalTime = 100; // update every 100ms
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min((currentStep / totalSteps) * 100, 100);
      setProgress(currentProgress);

      // Text Logic based on progress
      if (currentProgress < 30) {
        setStatusText("PROCESSING");
      } else if (currentProgress < 60) {
        setStatusText("CREATING LINK");
      } else if (currentProgress < 90) {
        setStatusText("GENERATING LINK");
      } else {
        setStatusText("SECURE LINK GENERATED");
      }

      if (currentProgress >= 100) {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 pb-8">
      <style>
        {`
          @keyframes progress-shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}
      </style>
      
      {/* Header */}
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Final Preparation</h1>
      
      {/* Ads: Top Placement (2 Ads) */}
      <div className="space-y-4 mb-6">
        <AdBanner label="Advertisement" />
        <AdBanner label="Advertisement" />
      </div>

      {/* Social Bar 1 */}
      <SocialBarAd label="Advertisement" />

      <p className="text-gray-600 dark:text-gray-300 mb-8 text-sm leading-relaxed">
        Your download is almost ready. This final page provides detailed file information, compatibility checks, and what other users are saying. We want you to be completely confident in your download.
      </p>

      {/* File Details Section */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <FileText className="text-blue-500 dark:text-blue-400" size={20} /> File Details
      </h2>
      
      <div className="space-y-4 mb-8">
        {/* Option 1 */}
        <div className="bg-white dark:bg-[#131b36] border border-gray-200 dark:border-white/10 rounded-xl p-5 shadow-lg">
            <h3 className="text-[#8b5cf6] font-bold mb-4 text-sm">Option 1: Auto OBB</h3>
            <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• File Name:</span>
                    <span className="text-gray-800 dark:text-gray-200">Astute_Proxy_OB51.apk</span>
                </li>
                <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• Size:</span>
                    <span className="text-gray-800 dark:text-gray-200">160 MB</span>
                </li>
                 <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• Update:</span>
                    <span className="text-gray-800 dark:text-gray-200">Obb51</span>
                </li>
                <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• Scan Status:</span>
                    <span className="text-green-600 dark:text-green-400 font-bold">Safe</span>
                </li>
            </ul>
        </div>

        {/* Option 2 */}
        <div className="bg-white dark:bg-[#131b36] border border-gray-200 dark:border-white/10 rounded-xl p-5 shadow-lg">
            <h3 className="text-[#8b5cf6] font-bold mb-4 text-sm">Option 2: Direct Install</h3>
             <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• File Name:</span>
                    <span className="text-gray-800 dark:text-gray-200">Astute_Proxy_OB51.apk</span>
                </li>
                <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• Size:</span>
                    <span className="text-gray-800 dark:text-gray-200">430 MB</span>
                </li>
                 <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• Update:</span>
                    <span className="text-gray-800 dark:text-gray-200">Obb51</span>
                </li>
                <li className="flex items-center gap-2">
                    <span className="text-gray-500 dark:text-gray-400 w-24">• Scan Status:</span>
                    <span className="text-green-600 dark:text-green-400 font-bold">Safe</span>
                </li>
            </ul>
        </div>
      </div>

      {/* Social Bar 2 */}
      <SocialBarAd label="Advertisement" />

      {/* Compatibility Information */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <Smartphone className="text-cyan-500 dark:text-cyan-400" size={20} /> Compatibility Information
      </h2>
      <div className="mb-8">
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">The Astute Proxy Server is designed for broad compatibility. Please ensure your device meets these minimum requirements for optimal performance:</p>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 ml-2">
            <li className="flex items-start gap-2">
                <span className="text-gray-500">•</span>
                <span><strong className="text-gray-900 dark:text-white">Android Version:</strong> 5.0 (Lollipop) or higher.</span>
            </li>
            <li className="flex items-start gap-2">
                <span className="text-gray-500">•</span>
                <span><strong className="text-gray-900 dark:text-white">RAM:</strong> 2 GB minimum.</span>
            </li>
            <li className="flex items-start gap-2">
                <span className="text-gray-500">•</span>
                <span><strong className="text-gray-900 dark:text-white">Storage:</strong> At least 200 MB of free space.</span>
            </li>
        </ul>
      </div>

      {/* What's New / Changelog */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <TrendingUp className="text-green-500 dark:text-green-400" size={20} /> What's New in This Version? (Changelog)
      </h2>
      <div className="mb-8">
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">We're constantly improving the experience. Here's what's new in the latest update:</p>
        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400 ml-2">
            <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-1">•</span>
                <span>Updated to support the latest <strong className="text-yellow-500 dark:text-yellow-400">Free Fire OB51 patch</strong>.</span>
            </li>
            <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-1">•</span>
                <span>Added all new bundles and weapon skins from the recent update.</span>
            </li>
            <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-1">•</span>
                <span>Improved server stability and reduced latency.</span>
            </li>
            <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-1">•</span>
                <span>Fixed minor bugs related to emote animations.</span>
            </li>
        </ul>
      </div>

      {/* User Reviews */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <Star className="text-yellow-400" size={20} /> User Reviews
      </h2>
      <div className="space-y-4 mb-8">
        {/* Review 1 */}
        <div className="bg-white dark:bg-[#131b36] p-5 rounded-xl border border-gray-200 dark:border-white/5">
            <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-gray-900 dark:text-white text-sm">MahiFFQueen143</span>
                <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 italic">"This is amazing! I can finally try out all the cool skins I could never afford. Works perfectly on my device. Highly recommend!"</p>
        </div>
        
        {/* Review 2 */}
        <div className="bg-white dark:bg-[#131b36] p-5 rounded-xl border border-gray-200 dark:border-white/5">
            <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-gray-900 dark:text-white text-sm">FF_KingGamer07</span>
                <div className="flex gap-0.5">
                    {[1,2,3,4].map(i => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                    <Star size={14} className="text-yellow-400" />
                </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 italic">"Really good tool for checking out new items. The download was fast and installation was easy. A bit of lag sometimes but overall great."</p>
        </div>
      </div>

      {/* Ads: Bottom Placement (2 Ads) */}
      <div className="space-y-4 mb-8">
        <AdBanner label="Advertisement" />
        <AdBanner label="Advertisement" />
      </div>

      {/* Download Progress */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <List className="text-purple-500 dark:text-purple-400" size={20} /> Your Download Progress
      </h2>
      <div className="mb-8">
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">We've prepared everything to ensure a smooth and secure download. Your request has been processed, and the file is ready on our high-speed server.</p>
        <div className="w-full bg-gray-200 dark:bg-[#1e293b] h-6 rounded-full relative overflow-hidden shadow-inner border border-gray-300 dark:border-white/5">
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700 dark:text-white z-10 tracking-wide uppercase">{statusText}</div>
            <div className="h-full bg-[#6366f1] transition-all duration-100 ease-linear relative overflow-hidden" style={{ width: `${progress}%` }}>
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full" style={{ animation: 'progress-shimmer 1.5s infinite linear' }}></div>
            </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
            The next page contains your unique download link. Click the button below to proceed and get your file.
        </p>
      </div>

      {/* Continue Button */}
      <button 
        onClick={onNext}
        disabled={!isComplete}
        className={`w-full font-bold py-3 rounded-lg flex items-center justify-center gap-2 border border-gray-200 dark:border-white/10 transition-all duration-300 ${
            isComplete 
            ? "bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_25px_rgba(124,58,237,0.6)] hover:scale-[1.01] cursor-pointer"
            : "bg-gray-200 dark:bg-gray-800 text-gray-500 cursor-not-allowed dark:grayscale dark:opacity-75"
        }`}
      >
        {isComplete ? (
            <>Continue to Download Page <ArrowRight size={20} /></>
        ) : (
             <><Loader2 className="animate-spin" size={18} /> Please Wait...</>
        )}
      </button>
    </div>
  );
};