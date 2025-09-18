import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black py-8">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white text-2xl font-bold mb-4">Binomio del pueblo 2026-2030</h3>
          <p className="text-white/70 mb-6">Juntos por un futuro mejor.</p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-[#FF1E18] hover:text-white transition-colors">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-[#FF1E18] hover:text-white transition-colors">
              <Twitter size={24} />
            </a>
            <a href="#" className="text-[#FF1E18] hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-[#FF1E18] hover:text-white transition-colors">
              <Youtube size={24} />
            </a>
          </div>
          <p className="text-white/50 text-sm">&copy; 2023 Todos los derechos reservados.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;