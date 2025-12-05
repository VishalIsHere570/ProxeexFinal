import React, { useEffect, useRef, useState } from 'react';

interface AdBannerProps {
    className?: string;
    label?: string;
    type?: 'native' | 'banner320';
}

export const AdBanner: React.FC<AdBannerProps> = ({ 
  className = "", 
  label = "Advertisement", 
  type = 'native' 
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Auto-refresh logic (Every 10 Seconds)
  useEffect(() => {
    const interval = setInterval(() => {
        setRefreshKey(prev => prev + 1);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Ad Rendering
  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
        const doc = iframe.contentWindow?.document;
        if (doc) {
            doc.open();
            
            let adContent = '';

            if (type === 'native') {
                // Native Banner 
                adContent = `
                    <script async="async" data-cfasync="false" src="//zoologicalmanufacture.com/b7b64a4627c69d16c9e0b3a6722a9316/invoke.js"></script>
                    <div id="container-b7b64a4627c69d16c9e0b3a6722a9316"></div>
                `;
            } else {
                // Banner 320x50
                adContent = `
                    <script type="text/javascript">
                        atOptions = {
                            'key' : '08b4ab11f3cf97005a72b02290e71347',
                            'format' : 'iframe',
                            'height' : 50,
                            'width' : 320,
                            'params' : {}
                        };
                    </script>
                    <script type="text/javascript" src="//zoologicalmanufacture.com/08b4ab11f3cf97005a72b02290e71347/invoke.js"></script>
                `;
            }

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
                            display: flex; 
                            justify-content: center; 
                            align-items: center; 
                            background-color: transparent; 
                            font-family: sans-serif;
                            width: 100%;
                            height: 100vh; 
                            overflow: hidden;
                        }
                    </style>
                </head>
                <body>
                    ${adContent}
                </body>
                </html>
            `);
            doc.close();
        }
    }
  }, [refreshKey, type]);

  const heightClass = type === 'native' ? 'h-[250px] md:h-[300px]' : 'h-[60px]';

  return (
    <div className={`w-full flex flex-col items-center justify-center my-4 ${className}`}>
        {label && <span className="text-[10px] text-gray-500 dark:text-gray-600 uppercase tracking-widest mb-1">{label}</span>}
        <div className={`w-full bg-gray-50 dark:bg-navy-800/20 rounded-lg border border-gray-200 dark:border-white/5 overflow-hidden flex justify-center items-center`}>
             <iframe 
                key={refreshKey}
                ref={iframeRef}
                title="Advertisement"
                className={`w-full ${heightClass} border-none`}
                style={{ backgroundColor: 'transparent' }}
                scrolling="no"
             />
        </div>
    </div>
  );
};