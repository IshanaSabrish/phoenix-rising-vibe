import { Target, Eye, Lightbulb, Flame, Zap } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Mission = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  const missionItems = [
    {
      icon: <Lightbulb className="w-8 h-8 text-amber-500" />,
      title: "Innovation",
      description: "Pushing the boundaries of AI and machine learning through cutting-edge research and development.",
      color: "from-amber-500/20 to-amber-500/5"
    },
    {
      icon: <Target className="w-8 h-8 text-orange-500" />,
      title: "Excellence",
      description: "Striving for the highest standards in all our projects and initiatives.",
      color: "from-orange-500/20 to-orange-500/5"
    },
    {
      icon: <Eye className="w-8 h-8 text-red-500" />,
      title: "Vision",
      description: "Shaping the future of technology with responsible and impactful AI solutions.",
      color: "from-red-500/20 to-red-500/5"
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-400" />,
      title: "Impact",
      description: "Creating solutions that make a real difference in people's lives and industries.",
      color: "from-amber-400/20 to-amber-400/5"
    }
  ];

  return (
    <section id="mission" className="py-24 relative overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(251, 146, 60, ${Math.random() * 0.1}) 0%, rgba(0,0,0,0) 70%`,
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeIn}
        >
          <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-amber-500/10 mb-6">
            <Flame className="w-5 h-5 text-amber-400 mr-2" />
            <span className="text-amber-400 text-sm font-medium">Our Purpose</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-400 to-red-500">
            Igniting Innovation, <span className="block mt-2">Empowering Future</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're on a mission to revolutionize the AI landscape through cutting-edge research, collaboration, and community-driven development.
          </p>
        </motion.div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {missionItems.map((item, index) => (
            <motion.div
              key={index}
              className={`p-0.5 rounded-2xl bg-gradient-to-br ${item.color} hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300`}
              custom={index}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeIn}
            >
              <div className="h-full bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300 mb-6 flex-grow">{item.description}</p>
                <div className="flex items-center text-amber-400 group cursor-pointer">
                  <span className="font-medium">Learn more</span>
                  <svg 
                    className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M14 5l7 7m0 0l-7 7m7-7H3" 
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
