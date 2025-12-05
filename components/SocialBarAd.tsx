import React, { useEffect, useRef, useState } from 'react';

interface SocialBarAdProps {
    className?: string;
    label?: string;
}

export const SocialBarAd: React.FC<SocialBarAdProps> = ({ className = "", label = "Advertisement" }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [key, setKey] = useState(0);

  // Auto-refresh periodically to ensure visibility
  useEffect(() => {
    const interval = setInterval(() => {
        setKey(prev => prev + 1);
    }, 5000); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
        const doc = iframe.contentWindow?.document;
        if (doc) {
            doc.open();
            doc.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <base target="_blank" />
                    <style>
                        body { 
                            margin: 0; 
                            padding: 0; 
                            background: transparent; 
                            font-family: sans-serif;
                            width: 100%;
                            height: 100vh;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            overflow: hidden;
                        }
                    </style>
                </head>
                <body>
                    <script type="text/javascript" src="//zoologicalmanufacture.com/25/eb/f9/25ebf9ffab89e7b743cf9511392f858c.js"></script>
                </body>
                </html>
            `);
            doc.close();
        }
    }
  }, [key]);

  return (
    <div className={`w-full flex flex-col items-center justify-center my-4 ${className}`}>
        {label && <span className="text-[10px] text-gray-500 dark:text-gray-600 uppercase tracking-widest mb-1">{label}</span>}
        <div className="w-full bg-gray-100 dark:bg-navy-800/10 rounded-lg overflow-hidden flex justify-center items-center border border-gray-200 dark:border-white/5">
             <iframe 
                key={key}
                ref={iframeRef}
                title="Social Bar Ad"
                className="w-full h-[160px] border-none"
                style={{ backgroundColor: 'transparent' }}
                scrolling="no"
             />
        </div>
    </div>
  );
};