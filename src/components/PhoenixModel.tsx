import React, { useEffect, useRef } from 'react';

const PhoenixModel: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Add transparent background to the iframe after load
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      try {
        // This will only work if the iframe is from the same origin
        const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
        if (iframeDoc) {
          iframeDoc.body.style.backgroundColor = 'transparent';
        }
      } catch (e) {
        console.log('Could not access iframe document:', e);
      }
    };

    iframe.addEventListener('load', handleLoad);
    return () => {
      iframe.removeEventListener('load', handleLoad);
    };
  }, []);

  // Updated URL with adjusted camera and lighting
  const modelUrl = `https://sketchfab.com/models/63aa006c7bbf4f90a7f56817ddb28ca9/embed?` + 
    `ui_theme=dark` +
    `&transparent=1` +
    `&background_color=00000000` +
    `&ambient_light=0.2` +
    `&directional_light=1.5` +
    `&autostart=1` +
    `&ui_infos=0` +
    `&ui_controls=0` +  // Disable all UI controls
    `&ui_inspector=0` +
    `&ui_stop=0` +      // Disable stop button
    `&camera=0` +       // Reset camera to default
    `&zoom=0.8`;        // Zoom out to fit the phoenix better

  return (
    <div className="w-full h-[500px] relative overflow-hidden">
      <div className="w-full h-full relative z-10">
        <iframe 
          ref={iframeRef}
          title="Phoenix" 
          className="w-full h-full bg-transparent"
          frameBorder="0"
          // Removed fullscreen and related attributes
          allow="autoplay; xr-spatial-tracking"
          xr-spatial-tracking
          src={modelUrl}
          style={{
            backgroundColor: 'transparent',
            mixBlendMode: 'lighten',
          }}
        />
      </div>
      {/* Add a subtle gradient overlay to make the phoenix stand out */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />
    </div>
  );
};

export default PhoenixModel;
