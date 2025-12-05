import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalAds } from './components/GlobalAds';
import { AdBanner } from './components/AdBanner';
import { SocialBarAd } from './components/SocialBarAd';
import { SmartlinkButton } from './components/SmartlinkButton';
import { 
  Settings, Server, FileText, AlertTriangle, HelpCircle, 
  Star, Rocket, Users, Smartphone, PlayCircle, Zap, 
  CheckCircle2, List, Info, TrendingUp, ShieldCheck, Gamepad2, Layers, Download, Package
} from 'lucide-react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Initialize theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-navy-900 text-gray-900 dark:text-white font-sans flex flex-col transition-colors duration-300">
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      {/* Global Ad Scripts Injection */}
      <GlobalAds />

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 pt-6 pb-12 space-y-12">
        
        {/* HERO SECTION */}
        <section className="space-y-6">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-tight text-center">
            Astute Free Fire Proxy Server
          </h1>
          
          <div className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed text-center max-w-2xl mx-auto">
            <p>
              Welcome! You are downloading the <strong className="text-brand-purple">Astute Proxy Server</strong>. 
              This tool provides a secure, sandboxed environment to unlock premium features, test skins, and enhance your gaming experience without risking your main account.
            </p>
          </div>

          {/* Top Ads */}
          <div className="space-y-4">
             <AdBanner label="Advertisement" type="native" />
             <SmartlinkButton />
          </div>
        </section>

        {/* FEATURES GRID */}
        <section>
          <div className="flex items-center gap-2 mb-6 justify-center">
             <h2 className="text-xl font-bold text-gray-900 dark:text-white">Key Features</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Feature 1 */}
             <div className="bg-white dark:bg-navy-800/50 backdrop-blur-sm border border-gray-200 dark:border-white/10 p-4 rounded-xl flex items-start gap-4 hover:shadow-lg transition-shadow">
                <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500">
                   <Layers size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-gray-900 dark:text-white text-sm">All Bundles</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">From legendary to mythic outfits unlocked instantly.</p>
                </div>
             </div>

             {/* Feature 2 */}
             <div className="bg-white dark:bg-navy-800/50 backdrop-blur-sm border border-gray-200 dark:border-white/10 p-4 rounded-xl flex items-start gap-4 hover:shadow-lg transition-shadow">
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-500">
                   <Zap size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-gray-900 dark:text-white text-sm">Unlimited Diamonds</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Get unlimited resources for testing purposes.</p>
                </div>
             </div>

             {/* Feature 3 */}
             <div className="bg-white dark:bg-navy-800/50 backdrop-blur-sm border border-gray-200 dark:border-white/10 p-4 rounded-xl flex items-start gap-4 hover:shadow-lg transition-shadow">
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                   <Gamepad2 size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-gray-900 dark:text-white text-sm">Emotes & Skins</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Access all emotes and rare weapon skins.</p>
                </div>
             </div>

             {/* Feature 4 */}
             <div className="bg-white dark:bg-navy-800/50 backdrop-blur-sm border border-gray-200 dark:border-white/10 p-4 rounded-xl flex items-start gap-4 hover:shadow-lg transition-shadow">
                <div className="p-3 rounded-lg bg-green-500/10 text-green-500">
                   <ShieldCheck size={24} />
                </div>
                <div>
                   <h3 className="font-bold text-gray-900 dark:text-white text-sm">Anti-Ban & No Root</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Safe to use without rooting your Android device.</p>
                </div>
             </div>
          </div>
        </section>

        {/* VERSION DETAILS */}
        <section className="bg-gray-100 dark:bg-navy-800/30 rounded-xl p-6 border border-gray-200 dark:border-white/5">
           <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
            <Info className="text-brand-cyan" size={20} /> 
            Version Details
          </h2>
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
                <strong className="text-gray-900 dark:text-white">Android Optimized:</strong> The app is lightweight and designed to run smoothly on a wide range of Android devices.
              </p>
            </li>
          </ul>
        </section>

        {/* MID PAGE ADS */}
        <div className="space-y-4">
            <SocialBarAd label="Advertisement" />
            <AdBanner label="Advertisement" type="native" />
        </div>

        {/* INSTALLATION GUIDE */}
        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white mb-6">
            <Settings className="text-brand-purple" size={24} /> Installation Guide
          </h2>
          
          <ol className="relative border-l border-gray-300 dark:border-white/10 ml-3 space-y-8">
            <li className="ml-6">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full shadow-sm ring-4 ring-gray-50 dark:ring-navy-900">1</span>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Enable Unknown Sources</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Go to Settings Security and enable "Install unknown apps".</p>
            </li>
            <li className="ml-6">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full shadow-sm ring-4 ring-gray-50 dark:ring-navy-900">2</span>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Download the APK</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Scroll to the bottom of this page and click the download button.</p>
            </li>
            <li className="ml-6">
               <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full shadow-sm ring-4 ring-gray-50 dark:ring-navy-900">3</span>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Install & Open</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Tap the file to install. Open the app and wait for resources to load.</p>
            </li>
            <li className="ml-6">
               <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-200 dark:bg-navy-900 text-brand-purple font-bold text-sm -left-3 rounded-full shadow-sm ring-4 ring-gray-50 dark:ring-navy-900">4</span>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Login as Guest</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Do not use your main account. Select "Guest Login" and enjoy!</p>
            </li>
          </ol>
        </section>

        {/* TIPS & FAQ */}
        <section className="space-y-6">
             {/* Warning Box */}
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-600/30 rounded-lg">
                <h3 className="text-yellow-600 dark:text-yellow-500 font-bold flex items-center gap-2 mb-3 text-sm">
                    <AlertTriangle size={18} /> Important Tips
                </h3>
                <ul className="text-xs text-gray-600 dark:text-gray-300 list-disc list-inside space-y-2">
                    <li>Always use the <strong>Guest Login</strong> option.</li>
                    <li>Ensure you have stable internet connection.</li>
                    <li>Delete the original game if you face installation errors.</li>
                </ul>
            </div>

            {/* FAQ */}
            <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-4">
                    <HelpCircle className="text-orange-400" size={20} /> Installation FAQs
                </h2>
                <div className="space-y-4">
                    <div className="bg-white dark:bg-navy-800/50 p-4 rounded-lg border border-gray-200 dark:border-white/5">
                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">App not installing?</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Check storage space and disable Play Protect in Google Play Store settings.</p>
                    </div>
                     <div className="bg-white dark:bg-navy-800/50 p-4 rounded-lg border border-gray-200 dark:border-white/5">
                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">Is root required?</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">No, this works on all non-rooted devices.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* USER REVIEWS */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Star className="text-yellow-400" size={20} /> User Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-[#131b36] p-5 rounded-xl border border-gray-200 dark:border-white/5 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-gray-900 dark:text-white text-sm">MahiFFQueen143</span>
                    <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                    </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 italic">"This is amazing! I can finally try out all the cool skins I could never afford."</p>
            </div>
            <div className="bg-white dark:bg-[#131b36] p-5 rounded-xl border border-gray-200 dark:border-white/5 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-gray-900 dark:text-white text-sm">FF_KingGamer07</span>
                    <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                    </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 italic">"Really good tool. The download was fast and installation was easy."</p>
            </div>
          </div>
        </section>

        {/* PRE-DOWNLOAD ADS */}
        <div className="space-y-4">
             <AdBanner label="Advertisement" type="banner320" />
        </div>

        {/* IMPORTANT NOTE (GOLDEN YELLOW) */}
        <section className="bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/40 dark:to-amber-900/40 border border-yellow-300 dark:border-yellow-600 rounded-lg p-6 shadow-[0_0_15px_rgba(234,179,8,0.2)] animate-pulse">
            <h3 className="text-lg font-black text-amber-700 dark:text-amber-400 flex items-center gap-2 mb-4 uppercase tracking-wide">
                <AlertTriangle className="animate-bounce" size={24} /> Important Note
            </h3>
            <div className="space-y-4">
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
        </section>

        {/* DOWNLOAD CENTER */}
        <section className="text-center pt-4">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Download Center</h2>
            <p className="text-[#8b5cf6] font-bold text-sm mb-6">Astute Proxy Server (Direct Links)</p>

            <div className="space-y-4 max-w-sm mx-auto mb-8">
                {/* Button 1: Auto OBB */}
                <button 
                    onClick={() => openLink('https://www.mediafire.com/file/ftcv0jwzb0awia7/Astute+Beta+Vip+Proxy.apk/file')}
                    className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-bold py-4 rounded-lg shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.6)] hover:scale-[1.02] transition-all flex flex-col items-center justify-center border border-white/10 cursor-pointer group"
                >
                    <div className="flex items-center gap-2 mb-1">
                        <Download size={20} className="text-white/90" />
                        <span className="text-lg shadow-sm">Astute Beta App</span>
                        <span className="bg-white/20 text-[10px] px-2 py-0.5 rounded text-white font-semibold uppercase tracking-wider">Auto OBB</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs opacity-90 font-medium tracking-wide">
                        <span>💾 160 MB</span>
                        <span className="w-1 h-1 bg-white/60 rounded-full"></span>
                        <span>⚡ Easy Install</span>
                    </div>
                </button>

                {/* Button 2: Manual Zip */}
                <button 
                    onClick={() => openLink('https://www.mediafire.com/file/i61c0y83jleokxt/Astute+Beta.apk.zip/file?dkey=mppeh91n24b&r=1346')}
                    className="w-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white font-bold py-4 rounded-lg shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.6)] hover:scale-[1.02] transition-all flex flex-col items-center justify-center border border-white/10 cursor-pointer group"
                >
                    <div className="flex items-center gap-2 mb-1">
                        <Package size={20} className="text-white/90" />
                        <span className="text-lg shadow-sm">Astute Beta Zip</span>
                        <span className="bg-white/20 text-[10px] px-2 py-0.5 rounded text-white font-semibold uppercase tracking-wider">Manual</span>
                    </div>
                     <div className="flex items-center gap-3 text-xs opacity-90 font-medium tracking-wide">
                        <span>📦 430 MB</span>
                        <span className="w-1 h-1 bg-white/60 rounded-full"></span>
                        <span>🔧 OBB + APK</span>
                    </div>
                </button>
            </div>

            {/* Banner Ad */}
            <AdBanner label="Advertisement" type="banner320" />

            <div className="mt-8">
                <p className="text-[#8b5cf6] font-bold text-sm mb-4">Watch Apply Process</p>
                {/* Minimal Tutorial Button - Orange Redesign */}
                <button 
                    onClick={() => openLink('https://www.youtube.com/watch?v=BAvnDkK8Gjs&t=234s')}
                    className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 overflow-hidden font-bold text-orange-500 transition-all duration-300 rounded-full border-2 border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] mx-auto cursor-pointer active:scale-95"
                >
                    <PlayCircle size={20} className="relative transition-transform group-hover:scale-110" />
                    <span className="relative uppercase tracking-wide text-xs">Watch Installation Tutorial</span>
                </button>
            </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default App;