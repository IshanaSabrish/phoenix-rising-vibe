import { Calendar, MapPin, Users, Trophy, Zap, Code } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const EventsTimeline = () => {
  const events = [
    {
      id: 1,
      title: "Phoenix Hackathon 2024",
      date: "March 15-17, 2024",
      location: "Tech Hub",
      type: "upcoming",
      description: "48-hour coding marathon to build innovative solutions for real-world problems.",
      participants: "100+",
      icon: Code,
      color: "text-phoenix-orange"
    },
    {
      id: 2,
      title: "Innovation Summit",
      date: "February 28, 2024",
      location: "Main Auditorium",
      type: "past",
      description: "Industry leaders sharing insights on emerging technologies and startup culture.",
      participants: "300+",
      icon: Trophy,
      color: "text-primary"
    },
    {
      id: 3,
      title: "Tech Workshop Series",
      date: "January 20, 2024",
      location: "Lab Complex",
      type: "past",
      description: "Hands-on workshops covering AI, blockchain, and modern web development.",
      participants: "150+",
      icon: Zap,
      color: "text-accent"
    },
    {
      id: 4,
      title: "Startup Pitch Competition",
      date: "April 10, 2024",
      location: "Innovation Center",
      type: "upcoming",
      description: "Student entrepreneurs presenting their startup ideas to investors and mentors.",
      participants: "50+",
      icon: Trophy,
      color: "text-phoenix-orange"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative bg-gradient-to-b from-gray-900 to-black">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500 mb-6">
            EVENTS TIMELINE
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join us in our journey of innovation, learning, and community building
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div 
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-gradient-to-b from-orange-500 via-pink-500 to-purple-500"></div>
          
          {events.map((event, index) => {
            const IconComponent = event.icon;
            const isLeft = index % 2 === 0;
            
            return (
              <motion.div
                key={event.id}
                className={`relative flex items-center mb-12 ${isLeft ? 'justify-start' : 'justify-end'}`}
                variants={itemVariants}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full border-4 border-gray-900 flex items-center justify-center z-10">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                
                {/* Event Card */}
                <motion.div 
                  className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 max-w-md border border-gray-700/50 ${
                    isLeft ? 'mr-auto pr-8' : 'ml-auto pl-8'
                  }`}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-orange-400" />
                      <span className="text-gray-400">{event.date}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        event.type === 'upcoming' 
                          ? 'bg-orange-500/20 text-orange-400' 
                          : 'bg-pink-500/20 text-pink-400'
                      }`}>
                        {event.type.toUpperCase()}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white">{event.title}</h3>
                    
                    <p className="text-gray-400 leading-relaxed">
                      {event.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-pink-400" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-orange-400" />
                        <span>{event.participants}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default EventsTimeline;