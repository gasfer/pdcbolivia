import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';
import { mediaItems } from '../data/media';

const GallerySection = () => {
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
          Galería Multimedia
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mediaItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-48 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                <ImageIcon size={40} className="text-white" />
              </div>
              <p className="mt-2 text-black text-sm font-medium">{item.alt}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;