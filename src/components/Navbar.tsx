import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Compass className="w-8 h-8 text-white group-hover:rotate-45 transition-transform duration-500" />
          <span className="text-xl font-serif tracking-widest uppercase">LuxVillas</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {[
            { name: 'Destinations', path: '/destinations' },
            { name: 'Experiences', path: '/experiences' },
            { name: 'About', path: '/about' },
            { name: 'Contact', path: '/contact' }
          ].map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className="micro-label hover:text-white transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <Link to="/contact" className="luxury-button">Book Now</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {[
              { name: 'Destinations', path: '/destinations' },
              { name: 'Experiences', path: '/experiences' },
              { name: 'About', path: '/about' },
              { name: 'Contact', path: '/contact' }
            ].map((item) => (
              <Link key={item.name} to={item.path} className="micro-label text-lg" onClick={() => setIsOpen(false)}>
                {item.name}
              </Link>
            ))}
            <Link to="/contact" className="luxury-button w-full text-center" onClick={() => setIsOpen(false)}>Book Now</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
