import React from 'react';
import { motion } from 'framer-motion';

const SimpleTeamSection = () => {
  return (
    <section className="relative py-24 bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Our Team</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Meet the talented individuals behind our success.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: item * 0.1 }}
              className="bg-gray-800 rounded-lg p-6 text-center"
            >
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gray-700"></div>
              <h3 className="text-xl font-semibold text-white">Team Member {item}</h3>
              <p className="text-gray-400">Role {item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleTeamSection;
