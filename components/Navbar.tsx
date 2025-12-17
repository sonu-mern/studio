
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
  onAuthClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onAuthClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Studio', href: '#studio' },
    { name: 'Booking', href: '#booking' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'courses', 'studio', 'booking'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4 bg-black/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center transform rotate-6 group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-display font-black text-2xl">S</span>
          </div>
          <span className="text-2xl font-display font-bold tracking-tight text-white">
            SOULFULL
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a 
                key={link.name} 
                href={link.href}
                className={`relative text-[10px] font-black tracking-[0.2em] uppercase transition-all duration-300 ${
                  isActive ? 'text-blue-400' : 'text-slate-500 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="navTab"
                    className="absolute -bottom-2 left-0 w-full h-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] rounded-full"
                  />
                )}
              </a>
            );
          })}
          
          <button 
            onClick={onAuthClick}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2.5 rounded-full border border-white/10 transition-all font-black text-[10px] uppercase tracking-widest"
          >
            <User className="w-4 h-4 text-blue-400" />
            <span>Login</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-white bg-white/5 rounded-xl border border-white/10"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-full right-0 w-full md:w-80 bg-slate-900 border-l border-b border-white/10 p-8 lg:hidden shadow-2xl h-screen md:h-auto"
          >
            <div className="flex flex-col space-y-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-display font-bold text-white hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-8 border-t border-white/5">
                <button 
                  onClick={() => { onAuthClick(); setIsOpen(false); }}
                  className="w-full bg-blue-600 p-5 rounded-2xl font-black text-xs uppercase tracking-widest text-white shadow-xl shadow-blue-600/20"
                >
                  Student Login
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
