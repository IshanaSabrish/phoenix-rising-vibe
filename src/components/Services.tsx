import { Mic, Wrench, Bot, Code, Users, BookOpen, ArrowRight } from "lucide-react";
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Animation variants
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const item: Variants = {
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
};

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Mic,
      title: "EXPERT WEBINARS",
      description: "Industry leaders share cutting-edge insights and real-world applications from the forefront of technology and innovation.",
      color: "from-purple-500 to-indigo-600"
    },
    {
      icon: Wrench,
      title: "HANDS-ON WORKSHOPS",
      description: "Interactive sessions with practical project-based learning that transforms theory into tangible, applicable skills.",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: Bot,
      title: "AI FOCUS",
      description: "Deep dive into artificial intelligence and emerging tech domains that shape tomorrow's digital landscape.",
      color: "from-orange-500 to-pink-600"
    },
    {
      icon: Code,
      title: "CODING BOOTCAMPS",
      description: "Intensive programming sessions covering modern frameworks, best practices, and real-world development scenarios.",
      color: "from-green-500 to-teal-600"
    },
    {
      icon: Users,
      title: "MENTORSHIP PROGRAM",
      description: "Connect with industry veterans and peers for personalized guidance and career development support.",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: BookOpen,
      title: "RESEARCH INITIATIVES",
      description: "Collaborative research projects exploring cutting-edge technologies and innovative solutions to real-world problems.",
      color: "from-red-500 to-pink-600"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-gradient-to-b from-background to-muted/30">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-gradient-to-br from-primary/5 to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4">
            WHAT WE DO
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering minds through innovative learning experiences and transformative technology initiatives
          </p>
        </motion.div>
        
        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                className="group relative bg-card/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/30 hover:border-primary/50 overflow-hidden"
                whileHover={{ y: -5 }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`}></div>
                
                {/* Icon with gradient */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-br ${service.color} text-white`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                {/* Animated arrow on hover */}
                <div className="mt-6 inline-flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform duration-300">
                  Learn more
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* CTA Section */}
        <motion.div 
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="text-lg text-muted-foreground mb-8">
            Ready to transform your tech journey?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:scale-105">
            Join Our Community
          </button>
        </motion.div>
      </div>
      
      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          className="w-full h-16 text-background" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512,50,583,50c98.66,0,178.5-20.36,254.84-61.86,39.25-21.41,76.39-50.51,108.16-80.64L1200,0H0Z" 
            fill="currentColor"
            opacity="0.25"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Services;