import React, { useEffect } from 'react';

export const PopunderAd: React.FC = () => {
  useEffect(() => {
    // Create the script element
    const script = document.createElement('script');
    script.src = '//zoologicalmanufacture.com/7a/7e/f6/7a7ef65bf12b01ed0aec9b434ede932c.js';
    script.type = 'text/javascript';
    script.async = true;

    // Append to body to trigger execution
    document.body.appendChild(script);

    return () => {
      // Cleanup: Remove script tag when component unmounts
      // This helps clean up the DOM before the next step re-adds it
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return null; // This component does not render any visible UI
};