import { Code, Palette, Database, Globe, Smartphone, Brain } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const TechTeam = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const techMembers = [
    {
      name: "ALEX CHEN",
      role: "Full Stack Developer",
      specialty: "React & Node.js",
      description: "Building scalable web applications with modern JavaScript frameworks and cloud technologies.",
      icon: Code,
      gradient: "from-primary to-accent",
      skills: ["React", "Node.js", "AWS", "PostgreSQL"]
    },
    {
      name: "SARAH WILLIAMS", 
      role: "UI/UX Designer",
      specialty: "Design Systems",
      description: "Creating beautiful, user-centered designs that bridge the gap between functionality and aesthetics.",
      icon: Palette,
      gradient: "from-phoenix-orange to-primary",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research"]
    },
    {
      name: "MIKE RODRIGUEZ",
      role: "Data Scientist",
      specialty: "Machine Learning",
      description: "Leveraging AI and data analytics to derive insights and build intelligent systems.",
      icon: Brain,
      gradient: "from-accent to-phoenix-orange",
      skills: ["Python", "TensorFlow", "Data Viz", "MLOps"]
    },
    {
      name: "EMILY ZHANG",
      role: "Mobile Developer",
      specialty: "Cross-Platform Apps",
      description: "Developing innovative mobile experiences using React Native and Flutter frameworks.",
      icon: Smartphone,
      gradient: "from-primary to-phoenix-orange",
      skills: ["React Native", "Flutter", "iOS", "Android"]
    },
    {
      name: "JAMES KUMAR",
      role: "DevOps Engineer",
      specialty: "Cloud Infrastructure",
      description: "Ensuring seamless deployment and scaling through robust CI/CD pipelines and monitoring.",
      icon: Database,
      gradient: "from-accent to-primary",
      skills: ["Docker", "Kubernetes", "Jenkins", "Monitoring"]
    },
    {
      name: "LISA MARTINEZ",
      role: "Frontend Specialist",
      specialty: "Web Performance",
      description: "Optimizing user experiences through performance-focused frontend development and testing.",
      icon: Globe,
      gradient: "from-phoenix-orange to-accent",
      skills: ["Vue.js", "TypeScript", "WebPack", "Testing"]
    }
  ];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % Math.ceil(techMembers.length / 3));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + Math.ceil(techMembers.length / 3)) % Math.ceil(techMembers.length / 3));
  };

  const getVisibleMembers = () => {
    const startIndex = activeSlide * 3;
    return techMembers.slice(startIndex, startIndex + 3);
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background opacity-30"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            TECH & DESIGN TEAM
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the brilliant minds behind our technological innovations and creative solutions
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            key={activeSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
          >
            {getVisibleMembers().map((member, index) => {
              const IconComponent = member.icon;
              return (
                <motion.div
                  key={`${activeSlide}-${index}`}
                  className="interactive-card p-6 text-center space-y-6"
                  initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 10,
                    rotateX: 5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="relative">
                    <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.gradient} p-6 mx-auto flex items-center justify-center neon-glow group-hover:animate-glow-pulse`}>
                      <IconComponent className="w-12 h-12 text-background" />
                    </div>
                    <div className="phoenix-flame"></div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary mb-1">
                        {member.name}
                      </h3>
                      <p className="text-accent font-semibold mb-2">
                        {member.role}
                      </p>
                      <p className="text-sm text-phoenix-orange font-medium">
                        {member.specialty}
                      </p>
                    </div>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {member.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-gradient-to-r from-primary/20 to-accent/20 text-primary text-xs rounded-full border border-primary/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-4 mt-12">
            <motion.button
              onClick={prevSlide}
              className="glass-card p-3 rounded-full hover:bg-primary/20 transition-all duration-300 neon-glow"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            
            <div className="flex space-x-2">
              {Array.from({ length: Math.ceil(techMembers.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeSlide 
                      ? 'bg-primary shadow-lg shadow-primary/50' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
            
            <motion.button
              onClick={nextSlide}
              className="glass-card p-3 rounded-full hover:bg-primary/20 transition-all duration-300 neon-glow"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechTeam;