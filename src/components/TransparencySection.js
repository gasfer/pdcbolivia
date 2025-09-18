import React from 'react';
import { motion } from 'framer-motion';
import { FileText, UserCheck, Scale } from 'lucide-react';
import { transparencyItems } from '../data/transparency';

const TransparencySection = () => {
  const icons = { FileText, UserCheck, Scale };

  return (
    <section className="py-20 bg-[#006A74]">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-white text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Transparencia Total
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {transparencyItems.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Icon size={48} className="text-[#FF1E18] mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/90">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TransparencySection;