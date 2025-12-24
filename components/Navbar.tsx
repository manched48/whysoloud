import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Megaphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Story', path: '/story' },
    { name: 'Work', path: '/projects' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className="fixed top-6 left-0 w-full z-50 px-4 md:px-0 flex justify-center pointer-events-none">
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "circOut" }}
          className={`
            pointer-events-auto
            flex items-center justify-between 
            backdrop-blur-xl border border-white/10
            rounded-full px-6 py-3 transition-all duration-300
            ${scrolled ? 'bg-black/80 shadow-2xl w-[90%] md:w-auto gap-4 md:gap-12' : 'bg-black/50 w-[95%] md:w-[800px]'}
          `}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative">
               <Megaphone className="h-6 w-6 text-wsl-neon transform group-hover:rotate-[-15deg] transition-transform duration-300" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-wsl-neon transition-colors">
              WSL
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`
                  relative px-5 py-2 text-sm font-medium rounded-full transition-all duration-300
                  ${isActive(link.path) ? 'bg-white text-black' : 'text-white/70 hover:text-white hover:bg-white/10'}
                `}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
             <Link 
              to="/contact" 
              className="hidden md:block px-5 py-2 bg-wsl-neon text-black text-sm font-bold rounded-full hover:bg-white transition-colors"
            >
              Let's Talk
            </Link>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-1"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center md:hidden"
          >
             <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-4xl font-black uppercase tracking-tight ${isActive(link.path) ? 'text-wsl-neon' : 'text-white'}`}
                >
                  {link.name}
                </Link>
              ))}
               <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 px-8 py-3 bg-wsl-neon text-black font-bold text-xl rounded-full"
                >
                  Let's Talk
                </Link>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;