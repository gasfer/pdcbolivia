import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Home, User, FileText, Newspaper, Image, Mail, Shield, Facebook, Twitter, Instagram } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { to: '/', label: 'Inicio', icon: Home },
    { to: '/rodrigo', label: 'Rodrigo Paz', icon: User },
    { to: '/lara', label: 'Edman Lara', icon: User },
    { to: '/propuestas', label: 'Propuestas', icon: FileText },
    { to: '/noticias', label: 'Noticias', icon: Newspaper },
    { to: '/galeria', label: 'Galería', icon: Image },
    { to: '/contacto', label: 'Participa', icon: Mail },
    { to: '/transparencia', label: 'Transparencia', icon: Shield }
  ];

  const socialItems = [
    { to: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
    { to: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
    { to: 'https://instagram.com', icon: Instagram, label: 'Instagram' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#006A74] shadow-lg backdrop-blur-md' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-[#FF1E18] rounded-full flex items-center justify-center overflow-hidden">
            <img
              src="PDC_Bolivia.png"
              alt="PDC - Bolivia"
              className="w-10 h-10 object-contain bg-white rounded-full"
            />
          </div>
          <span className="text-white font-bold text-lg">PDC - Bolivia</span>
        </Link>

        {/* MENÚ DESKTOP */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                  isActive(item.to)
                    ? 'bg-[#FF1E18]/20 border border-[#FF1E18] text-[#FF1E18]'
                    : 'text-white hover:bg-[#FF1E18]/10 hover:text-[#FF1E18] hover:scale-105'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}

          {/* REDES SOCIALES DESKTOP */}
          <div className="flex items-center space-x-4 ml-6">
            {socialItems.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#FF1E18] hover:scale-110 transition-all duration-300 p-2 rounded-full bg-white/10"
                  title={social.label}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* BOTÓN HAMBURGUESA */}
        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-[#FF1E18]/20 transition-colors"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MENÚ MÓVIL */}
      {isMobileOpen && (
        <motion.div
          className="md:hidden bg-[#006A74]/95 backdrop-blur-md px-4 py-4 space-y-4 border-t border-white/10"
          initial={{ opacity: 0, height: 0, y: -20 }}
          animate={{ opacity: 1, height: 'auto', y: 0 }}
          exit={{ opacity: 0, height: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center space-x-3 py-3 px-2 rounded-xl transition-all duration-300 ${
                  isActive(item.to)
                    ? 'bg-[#FF1E18]/30 text-[#FF1E18] font-semibold'
                    : 'text-white hover:bg-[#FF1E18]/20 hover:scale-105'
                }`}
                onClick={() => setIsMobileOpen(false)}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}

          {/* REDES SOCIALES MÓVIL */}
          <div className="pt-4 border-t border-white/10">
            <span className="text-white/70 text-sm font-medium mb-3 block">Síguenos en:</span>
            <div className="flex space-x-4">
              {socialItems.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#FF1E18] hover:scale-110 transition-all duration-300 p-2 rounded-full bg-white/10"
                    title={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
