import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

// Import images from assets
import deveshImg from '../assets/team/leadership/devesh.png';
import vishnupriyaImg from '../assets/team/leadership/vishnupriya.png';
import ishanaImg from '../assets/team/leadership/ishana.png';
import harishMImg from '../assets/team/leadership/harishM.png';
import harishTImg from '../assets/team/leadership/harishT.png';

interface TeamMember {
  name: string;
  role: string;
  image: string;
  color: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

interface TeamGroup {
  title: string;
  color: string;
  members: TeamMember[];
}

const teamData: TeamGroup[] = [
  {
    title: 'Executive Board',
    color: '#FF8C42', // Warm orange
    members: [
      {
        name: 'DEVESH D',
        role: 'President',
        image: deveshImg,
        color: '#FF8C42', // Warm orange
      },
      {
        name: 'HARISH M',
        role: 'Vice President',
        image: harishMImg,
        color: '#FF8C42', // Warm orange
      },
      {
        name: 'HARISH T',
        role: 'Secretary',
        image: harishTImg,
        color: '#FF8C42', // Warm orange
      },
      {
        name: 'VISHNU PRIYA C S',
        role: 'Joint Secretary',
        image: vishnupriyaImg,
        color: '#FF8C42', // Warm orange
      },
      {
        name: 'ISHANA SABARISH',
        role: 'HR',
        image: ishanaImg,
        color: '#FF8C42', // Warm orange
      },
    ],
  },
  {
    title: 'Technical Leadership',
    color: '#FFA07A', // Light salmon (pastel orange)
    members: [
      {
        name: 'HARSHINI S',
        role: 'Tech Lead',
        image: 'https://randomuser.me/api/portraits/women/3.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'DINESH KUMAR M',
        role: 'Tech Lead',
        image: 'https://randomuser.me/api/portraits/men/4.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'HARIHARAN S',
        role: 'Tech Lead',
        image: 'https://randomuser.me/api/portraits/men/5.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'SANJAI KUMAR S',
        role: 'Tech Lead',
        image: 'https://randomuser.me/api/portraits/men/6.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'SIVASANKARI P',
        role: 'Tech Lead',
        image: 'https://randomuser.me/api/portraits/women/4.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'SUNIL KUMAR M',
        role: 'Tech Lead',
        image: 'https://randomuser.me/api/portraits/men/7.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'HARISH KUMAR V',
        role: 'Event Team Head',
        image: 'https://randomuser.me/api/portraits/men/8.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'AFRAH M',
        role: 'Tech Team Lead',
        image: 'https://randomuser.me/api/portraits/women/5.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
      {
        name: 'AVISHIKAR KANNAN',
        role: 'Tech Team Lead',
        image: 'https://randomuser.me/api/portraits/men/9.jpg',
        color: '#FFA07A', // Light salmon (pastel orange)
      },
    ],
  },
  {
    title: 'Creative & Outreach',
    color: '#FFB347', // Pastel orange
    members: [
      {
        name: 'DHARSHINI VL',
        role: 'PR Lead',
        image: 'https://randomuser.me/api/portraits/women/6.jpg',
        color: '#FFB347', // Pastel orange
      },
      {
        name: 'SWATHI E',
        role: 'PR Lead',
        image: 'https://randomuser.me/api/portraits/women/7.jpg',
        color: '#FFB347', // Pastel orange
      },
      {
        name: 'TARUN AD',
        role: 'Design Head',
        image: 'https://randomuser.me/api/portraits/men/10.jpg',
        color: '#FFB347', // Pastel orange
      },
      {
        name: 'VIJAY',
        role: 'Design Head',
        image: 'https://randomuser.me/api/portraits/men/11.jpg',
        color: '#FFB347', // Pastel orange
      },
      {
        name: 'BENIN',
        role: 'Video Head',
        image: 'https://randomuser.me/api/portraits/men/12.jpg',
        color: '#FFB347', // Pastel orange
      },
    ],
  },
];

const TeamCard = ({ name, role, image, color }: TeamMember) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative group"
    >
      <div 
        className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center transition-all duration-300 transform group-hover:scale-105"
        style={{
          boxShadow: `0 10px 30px -5px ${color}40`
        }}
      >
        <div 
          className="w-32 h-32 mx-auto mb-6 rounded-full bg-cover bg-center border-4 border-gray-700 group-hover:border-opacity-50 transition-all duration-300 overflow-hidden"
          style={{
            backgroundImage: `url(${image})`,
            backgroundPosition: 'center 25%',
            backgroundSize: 'cover',
            borderColor: `${color}80`,
            boxShadow: `0 0 30px ${color}40`
          }}
        ></div>
        
        <h3 className="text-2xl font-bold text-orange-400 mb-1">{name}</h3>
        <p 
          className="text-lg mb-4"
          style={{ color }}
        >
          {role}
        </p>
      </div>
    </motion.div>
  );
};

const Team = () => {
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-400">
            Meet Our Team
          </h2>
          <p className="text-orange-200 max-w-2xl mx-auto text-lg">
            Passionate individuals driving innovation and excellence in AI and machine learning.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {teamData.map((group, index) => (
            <button
              key={group.title}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeTab === index
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg'
                  : 'bg-gray-800 text-orange-300 hover:bg-gray-700'
              }`}
              style={{
                border: activeTab === index ? 'none' : `1px solid ${group.color}40`,
              }}
            >
              {group.title}
            </button>
          ))}
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamData[activeTab].members.map((member, index) => (
            <TeamCard key={`${member.name}-${index}`} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;