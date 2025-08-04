import React, { useEffect, useRef } from 'react';

const ParticleBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hide Spline watermarks and controls
    const hideWatermarks = () => {
      const watermarks = [
        '.spline-watermark',
        '.spline-credits',
        '.spline-logo',
        '.spline-powered-by',
        '[class*="spline" i]',
        'a[href*="spline" i]',
        'div[style*="spline" i]',
        'div[data-*="spline" i]',
      ];

      watermarks.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
          if (el instanceof HTMLElement) {
            el.style.display = 'none';
          }
        });
      });
    };

    // Set up a mutation observer to catch any dynamically added elements
    const observer = new MutationObserver(hideWatermarks);
    if (containerRef.current) {
      observer.observe(document.body, { childList: true, subtree: true });
    }

    // Initial cleanup
    hideWatermarks();

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0" ref={containerRef}>
      <iframe
        src="https://my.spline.design/particlesmoment-oOikiOMIlR9PTOUUVeKe6QrG/"
        title="Particle Background"
        className="w-full h-full opacity-70"
        frameBorder="0"
        allowFullScreen={false}
        allow="autoplay; xr-spatial-tracking"
        xr-spatial-tracking
      />
    </div>
  );
};

export default ParticleBackground;
