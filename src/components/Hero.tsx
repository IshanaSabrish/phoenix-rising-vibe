import { motion } from "framer-motion";
import { useState, useEffect, useRef } from 'react';
import PhoenixModel from './PhoenixModel';
import ParticleBackground from './ParticleBackground';

// Font styles
const fonts = {
  playfair: {
    className: 'font-playfair',
    style: {
      fontFamily: '"Playfair Display", serif',
    }
  },
  poppins: {
    className: 'font-poppins',
    style: {
      fontFamily: '"Poppins", sans-serif',
    }
  }
};

const SplineViewer = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isLoading) {
        setError('Taking too long to load. Please check your connection.');
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [isLoading]);

  const handleLoad = () => {
    setIsLoading(false);
    setError(null);
  };

  const handleError = () => {
    setIsLoading(false);
    setError('Failed to load 3D scene. Please try refreshing the page.');
  };

  // Add CSS to hide watermarks and load fonts
  useEffect(() => {
    // Hide watermarks
    const style = document.createElement('style');
    style.textContent = `
      .spline-watermark, 
      .spline-credits, 
      [class*="watermark"], 
      [class*="credit"] {
        display: none !important;
      }
    `;
    
    // Load Google Fonts
    const fontLink = document.createElement('link');
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Poppins:wght@300;400;600&display=swap';
    fontLink.rel = 'stylesheet';
    
    document.head.appendChild(style);
    document.head.appendChild(fontLink);
    
    return () => {
      document.head.removeChild(style);
      document.head.removeChild(fontLink);
    };
  }, []);

  if (error) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black text-white p-4 text-center">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" ref={containerRef}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
          <div className="animate-pulse text-orange-500">Loading 3D scene...</div>
        </div>
      )}
      <iframe 
        src="https://my.spline.design/astarlikeourown-uuy2NTH4N41sSleMBck8ITDw/" 
        className="w-full h-full absolute inset-0 border-0"
        title="3D Starfield Animation"
        allow="autoplay; fullscreen"
        allowFullScreen
        onLoad={handleLoad}
        onError={handleError}
      />
    </div>
  );
};

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-start pt-24 md:pt-32 justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* 3D Phoenix Model */}
      <div className="absolute inset-0 w-full h-full z-10 flex items-center justify-center -mt-16">
        <div className="w-full max-w-5xl h-[80vh] relative">
          <div className="absolute inset-0 w-full h-full flex items-center justify-center">
            <PhoenixModel />
          </div>
        </div>
      </div>
      
      {/* Hero Content */}
      <motion.div 
        className="relative z-20 text-center px-4 w-full mt-[60vh]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Main Heading */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h1 className="text-7xl md:text-9xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] relative">
            PHOENIX
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 text-transparent bg-clip-text animate-pulse">
              PHOENIX
            </span>
          </h1>
        </motion.div>
        
        {/* Subheading */}
        <motion.p 
          className="text-xl md:text-2xl font-light text-white/80 mt-8 max-w-2xl mx-auto leading-relaxed tracking-wide"
          style={{
            ...fonts.poppins.style,
            fontWeight: 300,
            letterSpacing: '0.05em'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className="text-orange-300">Igniting innovation</span>, 
          <span className="text-white/80"> powering the future</span>
        </motion.p>
        
        {/* Decorative Line */}
        <motion.div 
          className="w-32 h-0.5 bg-gradient-to-r from-transparent via-orange-400/80 to-transparent mt-10 mx-auto"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        />
      </motion.div>
      
      {/* Subtle floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => {
          const size = Math.random() * 5 + 1;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full bg-orange-400/10"
              initial={{
                opacity: 0,
                scale: 0,
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.2, 0],
                scale: [0, 1, 0],
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
              }}
              transition={{
                duration: 10 + Math.random() * 20,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: Math.random() * 5
              }}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                boxShadow: `0 0 ${size * 2}px ${size}px rgba(251, 146, 60, 0.1)`
              }}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Hero;