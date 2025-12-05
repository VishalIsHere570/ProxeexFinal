import React, { useEffect } from 'react';
import { Settings, Server, FileText, AlertTriangle, HelpCircle } from 'lucide-react';
import { UnlockActions } from '../components/UnlockActions';
import { AdBanner } from '../components/AdBanner';
import { SocialBarAd } from '../components/SocialBarAd';

interface InstructionsStepProps {
  onNext: () => void;
}

export const InstructionsStep: React.FC<InstructionsStepProps> = ({ onNext }) => {
  // FORCE RESET OF UNLOCK & ADS ON VISIT
  useEffect(() => {
    localStorage.removeItem("unlocked");
    localStorage.removeItem("unlockTime");
    localStorage.removeItem("dismissed");
    document.cookie = "adsClosed=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }, []);

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">
      
      {/* Header Section */}
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">
          Installation Guide & Verification
        </h1>
        
        {/* Ads: Top Placement (2 Ads) */}
        <div className="space-y-4 mb-6">
            <AdBanner label="Advertisement" />
            <AdBanner label="Advertisement" />
        </div>

        {/* Social Bar 1 */}
        <SocialBarAd label="Advertisement" />

        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
          You're one step closer to an enhanced gaming experience! This page provides essential instructions for a successful installation and explains our verification process, which helps us keep the service free and secure.
        </p>

        <div className="bg-blue-50 dark:bg-[#1e293b]/50 border border-brand-blue/30 p-4 rounded-lg shadow-inner">
          <p className="text-sm text-brand-blue font-semibold text-center leading-relaxed">
            Please read these instructions carefully to ensure the proxy server works correctly on your device.
          </p>
        </div>
      </div>

      {/* Social Bar 2 */}
      <SocialBarAd label="Advertisement" />

      {/* How to Install Section */}
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-6">
          <Settings className="text-brand-purple" size={20} /> How to Install the Astute Proxy APK
        </h2>

        <ol className="relative border-l border-gray-300 dark:border-white/10 ml-3 space-y-10">
          <li className="ml-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full">
              1.
            </span>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Enable Unknown Sources: <span className="font-normal text-gray-600 dark:text-gray-300">Before you can install the APK, you need to allow your device to install apps from outside the Google Play Store.</span></h3>
            <ul className="list-disc list-inside text-xs text-gray-500 dark:text-gray-400 space-y-1 ml-1 mt-2">
              <li>Go to your device's <strong className="text-gray-700 dark:text-gray-300">Settings</strong>.</li>
              <li>Navigate to <strong className="text-gray-700 dark:text-gray-300">Security</strong> or <strong className="text-gray-700 dark:text-gray-300">Privacy</strong>.</li>
              <li>Find the option labeled "Install unknown apps" or "Unknown sources" and enable it for your browser or file manager.</li>
            </ul>
          </li>
          <li className="ml-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full">
              2.
            </span>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Download the APK File: <span className="font-normal text-gray-600 dark:text-gray-300">Proceed to the final page using the button at the bottom to get the download link.</span></h3>
          </li>
          <li className="ml-6">
             <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full">
              3.
            </span>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Install the Application: <span className="font-normal text-gray-600 dark:text-gray-300">Once downloaded, open the APK file from your notifications or file manager. Tap "Install" and wait for the process to complete.</span></h3>
          </li>
          <li className="ml-6">
             <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full">
              4.
            </span>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Launch and Play: <span className="font-normal text-gray-600 dark:text-gray-300">Open the app. You will land directly inside a modded Free Fire lobby with everything unlocked. No login is required—just play and enjoy!</span></h3>
          </li>
        </ol>
      </div>

      {/* Verification Info Section */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Why is Verification Needed?</h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
          We implement a quick verification step to protect our download links from harmful bots and automated scripts. This ensures that only real users can access the files, which helps us:
        </p>
        <div className="space-y-3 mb-4">
            <div className="flex gap-3 items-start text-sm text-gray-600 dark:text-gray-300">
                <Server className="text-brand-cyan shrink-0 mt-0.5" size={16} />
                <span>Keep our servers online and available for everyone.</span>
            </div>
            <div className="flex gap-3 items-start text-sm text-gray-600 dark:text-gray-300">
                <FileText className="text-brand-purple shrink-0 mt-0.5" size={16} />
                <span>Ensure the integrity of the file you download.</span>
            </div>
            <div className="flex gap-3 items-start text-sm text-gray-600 dark:text-gray-300">
                <span className="bg-yellow-500 text-navy-900 text-[10px] font-bold px-1 rounded shrink-0 mt-0.5">Ad</span>
                <span>Support the project through our ad partners, allowing us to keep this service 100% free.</span>
            </div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
            The verification is simple, free, and only takes a moment. We appreciate your understanding and support!
        </p>
      </div>
      
      {/* Social Bar 3 */}
      <SocialBarAd label="Advertisement" />

      {/* Warning Box */}
      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-600/30 rounded-lg">
        <h3 className="text-yellow-600 dark:text-yellow-500 font-bold flex items-center gap-2 mb-3 text-sm">
            <AlertTriangle size={18} /> Important Tips & Warnings
        </h3>
        <ul className="text-xs text-gray-600 dark:text-gray-300 list-disc list-inside space-y-2">
            <li><strong className="text-gray-900 dark:text-white">Do not</strong> use your main account credentials. Always use the guest login option.</li>
            <li>This proxy is for fun and experimentation. It is not intended for competitive play.</li>
            <li>Ensure you have a stable internet connection for the best experience.</li>
        </ul>
      </div>

      {/* FAQ Section */}
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
            <HelpCircle className="text-orange-400" size={20} /> Installation FAQs
        </h2>
        <div className="space-y-6">
            <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">The app is not installing. What should I do?</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 pl-4 border-l-2 border-gray-300 dark:border-white/10">
                    Make sure you have enabled "Install unknown apps" in your Android settings. Also, ensure you have enough storage space on your device.
                </p>
            </div>
             <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">Is rooting my device necessary?</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 pl-4 border-l-2 border-gray-300 dark:border-white/10">
                    No, not at all. The Astute Proxy Server is designed to work on all Android devices without needing root access.
                </p>
            </div>
            <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">Can I install this alongside the original Free Fire app?</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 pl-4 border-l-2 border-gray-300 dark:border-white/10">
                    Yes, the proxy app has a different package name, so it can be installed on the same device as the official game without any conflicts.
                </p>
            </div>
        </div>
      </div>

      {/* Unlock Mechanism */}
      <UnlockActions onUnlockComplete={onNext} />
      
      {/* Ads: Bottom Placement (2 Ads) */}
      <div className="space-y-4">
        <AdBanner label="Advertisement" />
        <AdBanner label="Advertisement" />
      </div>
    </div>
  );
};