
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Compass, Briefcase, Car, Users, Image as ImageIcon, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Tours', path: '/tours', icon: <Compass size={20} /> },
    { name: 'Services', path: '/services', icon: <Briefcase size={20} /> },
    { name: 'Fleet', path: '/fleet', icon: <Car size={20} /> },
    { name: 'Guides', path: '/guides', icon: <Users size={20} /> },
    { name: 'Gallery', path: '/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Contact', path: '/contact', icon: <Phone size={20} /> },
  ];

  return (
    <>
      {/* Desktop Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 justify-between shadow-sm">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-emerald to-ocean bg-clip-text text-transparent">
            LankaVoyage
          </span>
          <span className="text-xl">🇱🇰</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-emerald ${
                location.pathname === link.path ? 'text-emerald' : 'text-charcoal'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-emerald text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-emerald/90 transition-all shadow-lg"
          >
            Book Now
          </Link>
        </div>

        <button 
          className="lg:hidden p-2 text-charcoal"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col p-8 pt-24 gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 text-xl font-bold ${
                  location.pathname === link.path ? 'text-emerald' : 'text-charcoal'
                }`}
              >
                <span className="text-emerald">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation (Thumb Friendly) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass h-16 flex items-center justify-around border-t border-gray-200 px-2 pb-safe">
        {navLinks.slice(0, 5).map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex flex-col items-center gap-1 transition-colors ${
              location.pathname === link.path ? 'text-emerald' : 'text-gray-400'
            }`}
          >
            {link.icon}
            <span className="text-[10px] font-bold uppercase tracking-wider">{link.name}</span>
          </Link>
        ))}
      </div>
    </>
  );
};

export default Navbar;
