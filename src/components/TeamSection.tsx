import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useRef, useEffect } from 'react';
import { Linkedin, Twitter, Github, Mail, ArrowRight } from 'lucide-react';


interface TeamMember {
  name: string;
  role: string;
  image: string;
  color: string;
}

interface TeamGroup {
  title: string;
  color: string;
  members: TeamMember[];
}

interface TeamSectionProps {}

// Animation variants with proper typing
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
} as const;

// Team data with placeholder images
const teamData: TeamGroup[] = [
  {
    title: 'Leadership Team',
    color: '#8F00FF',
    members: [
      { 
        name: 'Devesh C', 
        role: 'President',
        image: '/src/assets/team/leadership/devesh.png',
        color: '#8F00FF'
      },
      { 
        name: 'Harish M', 
        role: 'Vice President',
        image: '/src/assets/team/leadership/harish-m.jpg',
        color: '#00C2FF'
      },
      { 
        name: 'Harish T', 
        role: 'Secretary',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
        color: '#FF6B00'
      },
      { 
        name: 'Vishnu Priya C S', 
        role: 'Joint Secretary',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=80',
        color: '#FF00AA'
      },
      { 
        name: 'Ishana Sabarish', 
        role: 'Human Resources',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
        color: '#00E5FF'
      },
    ],
  },
  {
    title: 'Tech Leadership',
    color: '#C41E3A',
    members: [
      // Tech Leadership team members will be added here
    ],
  },
  {
    title: 'Creative & Media',
    color: '#00A86B',
    members: [
      { 
        name: 'Dharshini VL', 
        role: 'Public Relations Lead',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
        color: '#00A86B'
      },
      { 
        name: 'Swathi E', 
        role: 'Public Relations Lead',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=80',
        color: '#FF9F1C'
      },
      { 
        name: 'Tarun AD', 
        role: 'Creative Director',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
        color: '#FF6B6B'
      },
      { 
        name: 'Vijay', 
        role: 'Design Lead',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        color: '#4ECDC4'
      },
      { 
        name: 'Benin', 
        role: 'Media Production Head',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
        color: '#8F00FF'
      },
    ],
  },
];

const TeamCard = ({ name, role, image, color }: TeamMember) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div 
      className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700/50 hover:border-gray-600/70 transition-all duration-500 h-[420px] flex flex-col"
      whileHover={{ 
        y: -10,
        boxShadow: `0 20px 40px -15px ${color}30`,
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.6,
        type: "spring",
        bounce: 0.2
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Image with gradient overlay */}
      <div className="relative h-64 overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${image})`,
            backgroundPosition: 'top center',
          }}
          animate={{
            scale: isHovered ? 1.1 : 1,
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        {/* Role tag */}
        <motion.div 
          className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
          style={{ backgroundColor: `${color}20`, color: color }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0.8,
            y: isHovered ? 0 : 10
          }}
          transition={{ delay: 0.1 }}
        >
          {role}
        </motion.div>
      </div>
      
      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <motion.h4 
            className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2"
            initial={{ backgroundSize: '200% 100%' }}
            animate={{
              backgroundPosition: isHovered ? '100% 0' : '0 0',
              transition: { duration: 1, ease: [0.4, 0, 0.2, 1] }
            }}
          >
            {name}
          </motion.h4>
          
          <motion.p 
            className="text-gray-400 text-sm mb-4"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0.8 }}
          >
            {role}
          </motion.p>
        </div>
        
        {/* Social Links */}
        <motion.div 
          className="flex space-x-3 mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0.8,
            y: isHovered ? 0 : 10
          }}
          transition={{ delay: 0.1 }}
        >
          <a 
            href="#" 
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
            onClick={(e) => e.preventDefault()}
            style={{ border: `1px solid ${color}40` }}
          >
            <Linkedin size={16} />
          </a>
          <a 
            href="#" 
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
            onClick={(e) => e.preventDefault()}
            style={{ border: `1px solid ${color}40` }}
          >
            <Twitter size={16} />
          </a>
          <a 
            href="#" 
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
            onClick={(e) => e.preventDefault()}
            style={{ border: `1px solid ${color}40` }}
          >
            <Github size={16} />
          </a>
          <a 
            href="#" 
            className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-300 hover:text-white transition-colors ml-auto"
            onClick={(e) => e.preventDefault()}
            style={{ border: `1px solid ${color}40` }}
          >
            <Mail size={16} />
          </a>
        </motion.div>
      </div>
      
      {/* Animated gradient overlay */}
      <motion.div 
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${isHovered ? '75% 30%' : '50% 50%'}, ${color}10, transparent 70%)`,
        }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      />
      
      {/* Subtle border highlight */}
      <motion.div 
        className="absolute inset-0 border-2 pointer-events-none rounded-2xl"
        style={{ borderColor: color }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ 
          opacity: isHovered ? 0.3 : 0,
          scale: isHovered ? 1.02 : 0.98
        }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      />
    </motion.div>
  );
};

interface TeamSectionProps {}

const SplineBackground = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Function to hide an element
    const hideElement = (el: HTMLElement) => {
      el.style.display = 'none';
      el.style.visibility = 'hidden';
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      el.style.position = 'absolute';
      el.style.height = '1px';
      el.style.width = '1px';
      el.style.overflow = 'hidden';
      el.style.clip = 'rect(0, 0, 0, 0)';
      el.style.whiteSpace = 'nowrap';
      el.style.border = '0';
      el.setAttribute('aria-hidden', 'true');
    };

    // Function to check and hide text nodes
    const hideTextNodes = (node: Node) => {
      const walker = document.createTreeWalker(
        node,
        NodeFilter.SHOW_TEXT
      );

      const textNodes: Node[] = [];
      let textNode: Node | null = null;
      
      while ((textNode = walker.nextNode())) {
        if (textNode.nodeValue?.includes('Spline')) {
          textNodes.push(textNode);
        }
      }

      textNodes.forEach(textNode => {
        const parent = textNode.parentNode;
        if (parent && parent.nodeType === Node.ELEMENT_NODE) {
          const element = parent as HTMLElement;
          if (!element.getAttribute('data-spline-ignore') && 
              element.tagName !== 'SCRIPT' && 
              element.tagName !== 'STYLE') {
            hideElement(element);
          }
        }
      });
    };

    // Hide watermarks in the main document
    const hideElements = () => {
      const selectors = [
        // General Spline watermarks
        '.spline-watermark',
        '.spline-credits',
        '.spline-logo',
        '.spline-powered-by',
        
        // Class-based selectors
        '[class*="watermark" i]',
        '[class*="credit" i]',
        '[class*="spline" i]',
        
        // Attribute-based selectors
        'a[href*="spline" i]',
        'div[style*="spline" i]',
        'div[data-*="spline" i]',
        'div[data-testid*="watermark" i]',
        'div[data-test*="watermark" i]',
        
        // Common Spline watermark containers
        'div[style*="z-index: 1000"]',
        'div[style*="position: fixed"]',
        'div[style*="bottom:"]',
        'div[style*="right:"]',
        'div[style*="left:"]',
        'div[style*="position: absolute"]',
        'div[style*="position:fixed"]',
        
        // Common parent elements that might contain watermarks
        'footer',
        'aside',
        'div[role="contentinfo"]'
      ];

      // Hide elements matching selectors
      selectors.forEach(selector => {
        try {
          document.querySelectorAll(selector).forEach(el => {
            if (el instanceof HTMLElement && !el.hasAttribute('data-spline-ignore')) {
              hideElement(el);
            }
          });
        } catch (e) {
          console.warn('Error processing selector:', selector, e);
        }
      });

      // Check text nodes for Spline mentions
      hideTextNodes(document.body);

      // Also check inside iframe
      if (iframeRef.current?.contentDocument) {
        hideTextNodes(iframeRef.current.contentDocument.body);
        
        selectors.forEach(selector => {
          try {
            iframeRef.current?.contentDocument?.querySelectorAll(selector).forEach(el => {
              if (el instanceof HTMLElement) {
                hideElement(el);
              }
            });
          } catch (e) {
            console.warn('Error processing iframe selector:', selector, e);
          }
        });
      }
    };

    // Set up MutationObserver to catch dynamically added elements
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          hideElements();
        }
      }
    });

    // Initial hide
    hideElements();

    // Start observing the document
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: false,
      characterData: false
    });

    // Set up interval as a fallback
    const interval = setInterval(hideElements, 1000);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);

  if (loadError) {
    return null; // Don't show anything if there's an error
  }

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden opacity-20">
      {/* Overlay to hide any potential watermarks */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-black/80 z-10 pointer-events-none"></div>
      
      <iframe 
        ref={iframeRef}
        src="https://my.spline.design/astarlikeourown-uuy2NTH4N41sSleMBck8ITDw/" 
        className="w-full h-full absolute inset-0 border-0 pointer-events-none"
        title="3D Background"
        allow="autoplay; fullscreen"
        allowFullScreen
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        onLoad={(e) => {
          setIsLoading(false);
          // Additional check after load to ensure watermark is hidden
          const iframe = e.target as HTMLIFrameElement;
          if (iframe.contentDocument) {
            const watermarks = iframe.contentDocument.querySelectorAll('.spline-watermark, .spline-credits, [class*="watermark"], [class*="credit"], .spline-logo, .spline-powered-by');
            watermarks.forEach(el => {
              if (el instanceof HTMLElement) {
                el.style.display = 'none';
                el.style.visibility = 'hidden';
                el.style.opacity = '0';
                el.style.pointerEvents = 'none';
                el.style.position = 'absolute';
                el.style.height = '0';
                el.style.width = '0';
                el.style.overflow = 'hidden';
              }
            });
          }
        }}
        onError={() => setLoadError('Failed to load 3D background')}
      />
    </div>
  );
};

interface TeamSectionProps {}

const TeamSection: React.FC<TeamSectionProps> = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-900 to-black" id="team" ref={ref}>
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-pink-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-32 bg-gradient-to-t from-black to-transparent z-10"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Meet Our Team
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Passionate individuals driving innovation and excellence in AI and machine learning.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {teamData.map((group, index) => (
            <motion.button
              key={group.title}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-2 rounded-full font-medium text-sm sm:text-base transition-all duration-300 ${
                activeTab === index
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants as any} // Type assertion to fix the variant type issue
            >
              {group.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Team Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {teamData[activeTab].members.map((member, index) => (
            <motion.div
              key={`${member.name}-${index}`}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 hover:bg-gray-800/80 transition-all duration-300 border border-gray-700/50 hover:border-purple-500/30 shadow-lg hover:shadow-xl hover:shadow-purple-500/10 overflow-hidden"
              variants={itemVariants as any} // Type assertion to fix the variant type issue
              whileHover={{ y: -5 }}
            >
              <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-purple-500/30 group-hover:border-purple-500/70 transition-all duration-300">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <div className="flex gap-3">
                    <a href="#" className="p-2 bg-gray-800/80 rounded-full hover:bg-purple-600 transition-colors">
                      <Linkedin className="w-4 h-4 text-white" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800/80 rounded-full hover:bg-blue-400 transition-colors">
                      <Twitter className="w-4 h-4 text-white" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors">
                      <Github className="w-4 h-4 text-white" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800/80 rounded-full hover:bg-red-500 transition-colors">
                      <Mail className="w-4 h-4 text-white" />
                    </a>
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-center mb-1 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                {member.name}
              </h3>
              <p className="text-center text-purple-300 text-sm font-medium mb-4">{member.role}</p>
              
              <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3 rounded-full font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/30"
          >
            Join Our Team
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </motion.div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.span 
            className="inline-block text-sm font-medium px-4 py-1 rounded-full bg-purple-500/10 text-purple-300 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Our Amazing Team
          </motion.span>
          
          <motion.h2 
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Team</span>
          </motion.h2>
          
          <motion.p 
            className="text-lg text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            The brilliant minds and creative souls who make everything possible
          </motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          className="flex justify-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="inline-flex bg-gray-800/50 backdrop-blur-sm rounded-full p-1.5 border border-gray-700/50 shadow-lg">
            {teamData.map((team, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={team.title}
                  onClick={() => setActiveTab(index)}
                  className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10 flex items-center">
                    {team.title}
                    {isActive && (
                      <motion.span 
                        className="ml-2"
                        initial={{ x: -5, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <ArrowRight size={14} />
                      </motion.span>
                    )}
                  </span>
                  {isActive && (
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full z-0"
                      layoutId="activeTab"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Team Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8"
            variants={container}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            {teamData[activeTab].members.map((member, index) => (
              <motion.div
                key={`${member.name}-${index}`}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 100,
                      damping: 15
                    }
                  }
                }}
              >
                <TeamCard {...member} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        {/* CTA Button */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
            <span className="relative z-10 flex items-center justify-center gap-2">
              View All Team Members
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </button>
        </motion.div>
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(60px)',
              opacity: 0.3
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
