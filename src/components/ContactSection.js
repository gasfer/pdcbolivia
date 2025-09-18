import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado! Gracias por tu apoyo.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-20 bg-[#006A74]">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <Mail size={48} className="text-[#FF1E18] mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-black mb-2">¡Únete a Nosotros!</h2>
            <p className="text-black/70">Envíanos tu mensaje y sé parte del cambio.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder="Tu nombre"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FF1E18]"
              required
            />
            <input
              type="email"
              placeholder="Tu email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FF1E18]"
              required
            />
            <textarea
              placeholder="Tu mensaje"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-[#FF1E18]"
              required
            />
            <motion.button
              type="submit"
              className="w-full bg-[#FF1E18] text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={20} />
              <span>Enviar Mensaje</span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;