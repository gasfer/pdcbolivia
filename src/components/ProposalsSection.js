import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { proposals } from '../data/proposals';

const ProposalsSection = () => {
  return (
    <section className="py-20 relative h-screen w-full bg-[#006A74] overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-white text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Nuestras Propuestas Políticas
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {proposals.map((proposal, index) => (
            <motion.div
              key={index}
              className="bg-white border-2 border-transparent rounded-2xl p-6 hover:border-[#FF1E18] transition-all duration-300 cursor-pointer group"
              whileHover={{ y: -10, scale: 1.02 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <FileText size={40} className="text-[#006A74] mb-4 group-hover:text-[#FF1E18] transition-colors" />
              <h3 className="text-xl font-bold text-black mb-2 group-hover:text-[#FF1E18] transition-colors">{proposal.title}</h3>
              <p className="text-black leading-relaxed">{proposal.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProposalsSection;