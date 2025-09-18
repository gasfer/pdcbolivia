// src/components/Hero.js
import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const propuestas = [
  {
    id: 1,
    title: "Propuesta 1",
    text: "Desarrollo económico sostenible para Bolivia.",
    image: "https://via.placeholder.com/1920x1080/006A74/FFFFFF?text=Propuesta+1",
  },
  {
    id: 2,
    title: "Propuesta 2",
    text: "Educación de calidad para todos.",
    image: "https://via.placeholder.com/1920x1080/FF1E18/FFFFFF?text=Propuesta+2",
  },
  {
    id: 3,
    title: "Propuesta 3",
    text: "Salud accesible y moderna.",
    image: "https://via.placeholder.com/1920x1080/000000/FFFFFF?text=Propuesta+3",
  },
  // 👉 Continúa hasta la propuesta 20
];

const Hero = () => {
  return (
    <section className="relative w-full h-screen">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full h-full"
      >
        {propuestas.map((item) => (
          <SwiperSlide key={item.id}>
            {/* Imagen de fondo */}
            <div
              className="w-full h-screen bg-cover bg-center relative"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              {/* Overlay de color */}
              <div className="absolute inset-0 h-screen w-full bg-[#006A74] overflow-hidden"></div>

              {/* Contenido superpuesto */}
              <div className="relative z-10 flex items-center justify-center h-full px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-3xl"
                >
                  <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
                    {item.title}
                  </h1>
                  <p className="text-lg md:text-2xl text-white/90 mb-8">
                    {item.text}
                  </p>
                  <motion.a
                    href="/propuestas"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#FF1E18] text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
                  >
                    Ver más
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
