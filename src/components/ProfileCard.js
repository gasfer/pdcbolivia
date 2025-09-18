import React from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle } from 'lucide-react';

const ProfileCard = ({ profile, accentColor = '#FF1E18' }) => {
  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-lg max-w-md mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <img
        src={profile.image}
        alt={profile.name}
        className="w-full h-64 object-cover rounded-2xl mb-6"
      />
      <h2 className="text-3xl font-bold text-black mb-2">{profile.name}</h2>
      <p className="text-[#FF1E18] font-semibold mb-4">{profile.role}</p>
      <p className="text-black text-lg mb-6 leading-relaxed">{profile.bio}</p>
      <div className="flex items-center space-x-2 mb-6">
        <Users size={20} className="text-[#006A74]" />
        <h3 className="text-black font-semibold">Destacados:</h3>
      </div>
      <ul className="space-y-2 mb-6">
        {profile.highlights.map((highlight, index) => (
          <motion.li
            key={index}
            className="flex items-center space-x-2 text-black"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <CheckCircle size={16} className={`text-${accentColor === '#FF1E18' ? 'red' : 'teal'}-500`} />
            <span>{highlight}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ProfileCard;