import React, { useEffect } from 'react';
import { List, Lightbulb, HelpCircle, PlayCircle, AlertTriangle } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';
import { SocialBarAd } from '../components/SocialBarAd';
import { SmartlinkButton } from '../components/SmartlinkButton';

export const DownloadStep: React.FC = () => {
  // FORCE RESET OF UNLOCK & ADS ON VISIT
  useEffect(() => {
    localStorage.removeItem("unlocked");
    localStorage.removeItem("unlockTime");
    localStorage.removeItem("dismissed");
    document.cookie = "adsClosed=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }, []);

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 pb-8">
      
      {/* Header */}
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">
        Your Download is Ready!
      </h1>
      
      {/* Ads: Top Placement */}
      <div className="space-y-4 mb-6">
        <SmartlinkButton />
        <AdBanner label="Advertisement" type="native" />
        <AdBanner label="Advertisement" type="banner320" />
      </div>

      {/* Intro Text */}
      <p className="text-gray-600 dark:text-gray-300 mb-8 text-sm leading-relaxed">
        Thank you for completing the previous steps. Your secure download link for the <strong className="text-gray-900 dark:text-white">Astute Free Fire Proxy Server</strong> has been generated and is available below. We appreciate your patience and support, which allows us to continue providing these tools for free.
      </p>

      {/* Final Instructions & Summary */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <List className="text-[#6366f1]" size={24} /> Final Instructions & Summary
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        Here is a quick recap of the installation process. Please follow these steps after downloading the file to ensure everything works correctly:
      </p>
      <ol className="list-decimal list-inside text-sm text-gray-600 dark:text-gray-300 space-y-3 mb-8 ml-1">
        <li>Make sure "Install from Unknown Sources" is enabled in your device settings.</li>
        <li>Tap the downloaded APK file to begin the installation.</li>
        <li>Once installed, open the application and use the guest login option.</li>
        <li>Enjoy unlimited access to all in-game items!</li>
      </ol>

      {/* Last-Minute Tips */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <Lightbulb className="text-yellow-400" size={24} /> Last-Minute Tips
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        To make your experience even better, consider these final tips:
      </p>
      <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-300 ml-1 mb-8">
          <li className="flex items-start gap-2">
            <span className="text-gray-500 mt-1">•</span>
            <span><strong className="text-gray-900 dark:text-white">Restart Your Device:</strong> If you experience any lag or performance issues after installation, a simple device restart can often resolve them.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-500 mt-1">•</span>
            <span><strong className="text-gray-900 dark:text-white">Clear Cache:</strong> Regularly clearing the app's cache from your device settings can help maintain smooth performance.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gray-500 mt-1">•</span>
            <span><strong className="text-gray-900 dark:text-white">Join our Community:</strong> For updates, support, and to connect with other players, consider joining our Telegram channel (link available in the app).</span>
          </li>
      </ul>
      
      {/* Social Bar */}
      <SocialBarAd label="Advertisement" />

      {/* IMPORTANT NOTE: GOLDEN YELLOW */}
      <div className="bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/40 dark:to-amber-900/40 border border-yellow-300 dark:border-yellow-600 rounded-lg p-6 mb-10 shadow-[0_0_15px_rgba(234,179,8,0.2)] animate-pulse">
        <h3 className="text-lg font-black text-amber-700 dark:text-amber-400 flex items-center gap-2 mb-4 uppercase tracking-wide">
             <AlertTriangle className="animate-bounce" size={24} /> Important Note
        </h3>
        
        <div className="space-y-5">
            <div>
                <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm mb-1">1. Download Failed in Your Device?</h4>
                <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
                    Make Sure You Turned Off The Google Play Protect & Deleted/Uninstalled the Original Free Fire Max Otherwise You Can't Install The FF Proxy.
                </p>
            </div>
             <div>
                <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm mb-1">2. Guest ID Login Error or Failed?</h4>
                <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
                    When You're Trying to Create a Guest Account Just Minimize The Screen & Come Back Again to Proxy App It'll Fixed Easily.
                </p>
            </div>
        </div>
      </div>

      {/* Final FAQs */}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <HelpCircle className="text-orange-500" size={24} /> Final FAQs
      </h2>
      <div className="space-y-6 mb-8">
        <div>
            <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">What if the download link doesn't work?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 pl-4 border-l-2 border-gray-300 dark:border-white/10 leading-relaxed">
                Our links are hosted on reliable servers like MediaFire. If you encounter an issue, please try refreshing the page or using a different browser. If the problem persists, the link may be temporarily down for an update.
            </p>
        </div>
        <div>
            <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">How will I get future updates?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 pl-4 border-l-2 border-gray-300 dark:border-white/10 leading-relaxed">
                We recommend bookmarking our website. When a new version of the proxy server is released, you can download it from here by following the same process.
            </p>
        </div>
      </div>

      <p className="text-center text-gray-500 dark:text-gray-400 text-sm mb-12">
         Click the button below to start your download. Thank you for visiting ProxeeXZone!
      </p>

      {/* Download Section */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Astute Proxy Server</h2>
        <p className="text-[#8b5cf6] font-bold text-sm mb-6">Proxy App (Direct Download)</p>

        <div className="space-y-4 max-w-sm mx-auto mb-8">
            <button 
                onClick={() => openLink('https://www.mediafire.com/file/ftcv0jwzb0awia7/Astute+Beta+Vip+Proxy.apk/file')}
                className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-bold py-4 rounded-lg shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.6)] hover:scale-[1.02] transition-all flex flex-col items-center justify-center border border-white/10 cursor-pointer"
            >
                <span className="text-base">Astute Beta App</span>
                <span className="text-[11px] font-normal opacity-90">(Auto Obb)</span>
            </button>
            <button 
                onClick={() => openLink('https://www.mediafire.com/file/i61c0y83jleokxt/Astute+Beta.apk.zip/file?dkey=mppeh91n24b&r=1346')}
                className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-bold py-4 rounded-lg shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.6)] hover:scale-[1.02] transition-all flex flex-col items-center justify-center border border-white/10 cursor-pointer"
            >
                <span className="text-base">Astute Beta App</span>
                <span className="text-[11px] font-normal opacity-90">(With Obb)</span>
            </button>
        </div>

        {/* Aggressive Ad before Video */}
        <AdBanner label="Advertisement" type="banner320" />

        <p className="text-[#8b5cf6] font-bold text-sm mb-4">Watch Apply Process</p>
        
        {/* Minimal Tutorial Button */}
        <button 
            onClick={() => openLink('https://www.youtube.com/watch?v=BAvnDkK8Gjs&t=234s')}
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 overflow-hidden font-medium text-red-500 transition-all duration-300 rounded-full border border-red-500 hover:bg-red-500 hover:text-white mx-auto cursor-pointer"
        >
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-200"></span>
            <PlayCircle size={18} className="relative transition-transform group-hover:scale-110" />
            <span className="relative">Watch Installation Tutorial</span>
        </button>
      </div>
      
      {/* Ads: Bottom Placement (2 Ads) */}
      <div className="space-y-4">
        <AdBanner label="Advertisement" type="native" />
        <SmartlinkButton />
      </div>

    </div>
  );
};