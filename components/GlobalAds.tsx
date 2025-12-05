import React, { useEffect, useRef } from 'react';

export const GlobalAds: React.FC = () => {
  // Ref to track how many times we've forced a reset
  const triggersRef = useRef(0);
  const MAX_TRIGGERS = 3; // Limit to 2-3 triggers as requested

  useEffect(() => {
    // -----------------------------------------------------------
    // CAP RESET LOGIC (Limited)
    // -----------------------------------------------------------
    const resetAdsterraCaps = () => {
      // If we've already triggered the reset logic 3 times, stop doing it.
      if (triggersRef.current >= MAX_TRIGGERS) return;

      triggersRef.current += 1;
      
      // Clear LocalStorage to reset frequency capping
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch (e) {}

      // Clear Cookies
      const cookies = document.cookie.split(";");
      for (let i = 0; i < cookies.length; i++) {
          const cookie = cookies[i];
          const eqPos = cookie.indexOf("=");
          const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      }
    };

    // -----------------------------------------------------------
    // TRIGGER HANDLER
    // -----------------------------------------------------------
    const handleTrigger = () => {
      resetAdsterraCaps();
    };

    // Trigger ONLY on click/touch. 
    // Removed 'scroll' to reduce aggression and spam.
    const events = ['click', 'touchstart'];
    events.forEach(event => window.addEventListener(event, handleTrigger, { passive: true }));

    // -----------------------------------------------------------
    // INJECT AD SCRIPTS
    // -----------------------------------------------------------
    const injectScripts = () => {
      const timestamp = Date.now();
      
      // 1. POPUNDER
      if (!document.querySelector('script[src*="85a8a6441116f2e1966be6a6251b51d4.js"]')) {
        const popScript = document.createElement('script');
        popScript.type = 'text/javascript';
        popScript.src = `//zoologicalmanufacture.com/85/a8/a6/85a8a6441116f2e1966be6a6251b51d4.js?t=${timestamp}`;
        popScript.id = 'ad-popunder';
        popScript.async = true;
        document.head.appendChild(popScript);
      }

      // 2. SOCIAL BAR
      if (!document.querySelector('script[src*="8e3f0a2dcec4cbcc32527acee7a9a72b.js"]')) {
        const socialScript = document.createElement('script');
        socialScript.type = 'text/javascript';
        socialScript.src = `//zoologicalmanufacture.com/8e/3f/0a/8e3f0a2dcec4cbcc32527acee7a9a72b.js?t=${timestamp}`;
        socialScript.id = 'ad-socialbar';
        socialScript.async = true;
        document.head.appendChild(socialScript);
      }
    };

    // Initial Injection
    injectScripts();

    // -----------------------------------------------------------
    // WATCHDOG
    // -----------------------------------------------------------
    const watchdog = setInterval(() => {
        // Only ensure scripts are present. 
        // We DO NOT reset caps here anymore to respect the 2-3 limit.
        injectScripts();
    }, 2000);

    return () => {
      events.forEach(event => window.removeEventListener(event, handleTrigger));
      clearInterval(watchdog);
    };
  }, []);

  return null;
};