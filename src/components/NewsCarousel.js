import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { newsItems } from '../data/news';

const NewsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % newsItems.length);
  };

  return (
    <section className="relative h-screen w-full bg-[#006A74] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          className="absolute inset-0 h-full w-full flex items-center justify-center"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="container mx-auto px-4 text-center relative z-10">
            <img
              src={newsItems[currentIndex].image}
              alt={newsItems[currentIndex].title}
              className="w-full h-[70vh] object-cover rounded-3xl mx-auto mb-8 shadow-2xl"
            />
            <h3 className="text-3xl font-bold text-white mb-4">{newsItems[currentIndex].title}</h3>
            <p className="text-white/90 text-lg mb-4 max-w-2xl mx-auto">{newsItems[currentIndex].description}</p>
            <p className="text-white/70">{newsItems[currentIndex].date}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#FF1E18]/80 text-white p-2 rounded-full hover:bg-[#FF1E18] transition-all"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#FF1E18]/80 text-white p-2 rounded-full hover:bg-[#FF1E18] transition-all"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {newsItems.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? 'bg-[#FF1E18]' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default NewsCarousel;