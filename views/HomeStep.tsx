import React, { useEffect } from 'react';
import { 
  HelpCircle, 
  Star, 
  Infinity, 
  ShieldCheck, 
  Lightbulb, 
  Gamepad2, 
  Info, 
  Rocket, 
  Users, 
  Smartphone, 
  ArrowRight 
} from 'lucide-react';
import { FeatureItem } from '../types';
import { AdBanner } from '../components/AdBanner';
import { SocialBarAd } from '../components/SocialBarAd';
import { SmartlinkButton } from '../components/SmartlinkButton';

interface HomeStepProps {
  onNext: () => void;
}

export const HomeStep: React.FC<HomeStepProps> = ({ onNext }) => {
  // FORCE RESET OF UNLOCK & ADS ON VISIT
  useEffect(() => {
    localStorage.removeItem("unlocked");
    localStorage.removeItem("unlockTime");
    localStorage.removeItem("dismissed");
    document.cookie = "adsClosed=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }, []);

  const features: FeatureItem[] = [
    { feature: 'All Bundles', description: 'From legendary to mythic outfits unlocked' },
    { feature: 'Unlimited Diamonds', description: 'Get diamonds and coins for free' },
    { feature: 'Emotes', description: 'Use all emotes anytime' },
    { feature: 'Weapon Skins', description: 'Rare & upgraded guns available' },
    { feature: 'No Root', description: 'Fully works without rooting your Android' },
    { feature: 'Anti-Ban', description: 'Doesn\'t touch official servers – safe to use' },
    { feature: 'No Login', description: 'Play as guest with full access' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-4">
      {/* Title */}
      <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white leading-tight">
        Astute Free Fire Proxy Server: Download Information
      </h1>

      {/* Ads: Top Placement (Aggressive) */}
      <div className="space-y-4">
        {/* Native Ad */}
        <AdBanner label="Advertisement" type="native" />
        {/* Smartlink Injection */}
        <SmartlinkButton />
        {/* 320x50 Banner */}
        <AdBanner label="Advertisement" type="banner320" />
      </div>

      {/* Social Bar (Managed globally, but adding specific placement here just in case) */}
      <SocialBarAd label="Advertisement" />

      {/* Intro Text */}
      <div className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
        <p>
          Welcome! This page provides all the details you need about the <strong className="text-gray-900 dark:text-white">Astute Free Fire Proxy Server</strong>. We believe in transparency, so you can understand exactly what you're downloading and how it enhances your gaming experience.
        </p>
      </div>

      {/* What is... */}
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-3">
          <HelpCircle className="text-brand-purple fill-brand-purple/20" size={20} /> 
          What is the Astute Free Fire Proxy Server?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          The <strong className="text-gray-900 dark:text-white">Astute Proxy Server</strong> is a custom-built private environment for Free Fire enthusiasts. It's not a hack or a cheat, but rather a sandboxed server that lets you experience the game with everything unlocked. Think of it as a VIP pass to explore all the premium items and features Garena has to offer, without any impact on your official game account.
        </p>
      </div>

      {/* Why Download... */}
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
          <Star className="text-yellow-400 fill-yellow-400/20" size={20} /> 
          Why Do People Download It?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Players love the Astute Proxy Server for several reasons:</p>
        <ul className="space-y-4">
          <li className="flex gap-3 items-start">
            <Infinity className="text-brand-cyan shrink-0 mt-0.5" size={16} />
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              <strong className="text-gray-900 dark:text-white">Total Freedom:</strong> Instantly access every skin, bundle, emote, and weapon in the game. It's the ultimate way to customize your character and find your perfect style.
            </p>
          </li>
          <li className="flex gap-3 items-start">
            <ShieldCheck className="text-green-500 dark:text-green-400 shrink-0 mt-0.5" size={16} />
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              <strong className="text-gray-900 dark:text-white">Safe Exploration:</strong> Because it operates on a separate server, your main account is never at risk. You can experiment freely without fear of bans or penalties.
            </p>
          </li>
          <li className="flex gap-3 items-start">
            <Lightbulb className="text-purple-500 dark:text-purple-400 shrink-0 mt-0.5" size={16} />
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              <strong className="text-gray-900 dark:text-white">Strategic Advantage:</strong> Test out different character skills and weapon attachments to discover powerful combinations you can apply in the official game.
            </p>
          </li>
        </ul>
      </div>

      {/* Middle Ad Section */}
      <AdBanner label="Advertisement" type="native" />

      {/* Key Features Table */}
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
          <Gamepad2 className="text-brand-blue" size={20} /> 
          Key Features of Astute Free Fire Proxy
        </h2>
        
        <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-navy-800/30 shadow-sm dark:shadow-none">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 dark:bg-navy-900/80 uppercase text-[10px] tracking-wider font-bold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/5">
              <tr>
                <th className="px-4 py-3">Feature</th>
                <th className="px-4 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-white/5">
              {features.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">{item.feature}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Version Details */}
      <div className="mt-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
          <Info className="text-brand-cyan" size={20} /> 
          Version Details & User Benefits
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
          This download is for the latest version, fully compatible with the <strong className="text-yellow-500 dark:text-yellow-400">OB51 Update</strong>. We regularly update the server to ensure a smooth, bug-free experience. By using this proxy, you benefit from:
        </p>
        <ul className="space-y-4">
          <li className="flex gap-3 items-start">
            <Rocket className="text-pink-500 shrink-0 mt-0.5" size={16} />
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              <strong className="text-gray-900 dark:text-white">Instant Access:</strong> No waiting, no grinding. Everything is unlocked the moment you log in.
            </p>
          </li>
          <li className="flex gap-3 items-start">
            <Users className="text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" size={16} />
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              <strong className="text-gray-900 dark:text-white">Guest Login:</strong> No need to use your personal credentials. The proxy works perfectly with a guest account.
            </p>
          </li>
          <li className="flex gap-3 items-start">
            <Smartphone className="text-gray-500 dark:text-gray-300 shrink-0 mt-0.5" size={16} />
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              <strong className="text-gray-900 dark:text-white">Android Optimized:</strong> The app is lightweight and designed to run smoothly on a wide range of Android devices without rooting.
            </p>
          </li>
        </ul>
      </div>

      {/* FAQ */}
      <div className="mt-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
            <span className="text-yellow-500 text-xl font-bold">?</span> Frequently Asked Questions (FAQ)
        </h2>
        <div className="space-y-6">
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">Is this safe for my device?</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed pl-4 border-l-2 border-gray-300 dark:border-white/10">
                    Absolutely. The file is scanned for viruses and is 100% clean. It does not require special permissions that could compromise your device.
                </p>
            </div>
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">Will I get banned on my main Free Fire account?</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed pl-4 border-l-2 border-gray-300 dark:border-white/10">
                    No. The proxy server is completely separate from the official Garena servers. Your activity here has no connection to your main account.
                </p>
            </div>
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">Does this cost money?</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed pl-4 border-l-2 border-gray-300 dark:border-white/10">
                    No, this tool is provided completely free of charge. We support the project through non-intrusive ads on this website.
                </p>
            </div>
        </div>
      </div>

      {/* Ads: Bottom Placement */}
      <div className="space-y-4">
        <AdBanner label="Advertisement" type="native" />
        <SmartlinkButton />
      </div>

      {/* Next Button */}
      <button 
        onClick={onNext}
        className="w-full bg-gradient-to-r from-brand-purple to-purple-600 text-white font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 mt-4"
      >
        Continue to Next Step <ArrowRight size={20} />
      </button>
    </div>
  );
};