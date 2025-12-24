import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Megaphone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/story' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
               <Megaphone className="h-8 w-8 text-black transform group-hover:rotate-[-15deg] transition-transform duration-300" />
               <div className="absolute -top-1 -right-1 w-3 h-3 bg-wsl-neon rounded-full border border-black animate-pulse"></div>
            </div>
            <span className="font-black text-2xl tracking-tight uppercase leading-none">
              Why<br/>So<span className="text-wsl-blue">Loud</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-3 py-2 text-sm font-bold uppercase tracking-wider transition-colors duration-200
                  ${isActive(link.path) ? 'text-wsl-blue' : 'text-gray-900 hover:text-wsl-blue'}
                `}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-wsl-neon transform skew-x-12"></span>
                )}
              </Link>
            ))}
            <Link to="/contact" className="ml-4 px-6 py-2 bg-black text-white font-bold uppercase text-sm hover:bg-wsl-blue hover:scale-105 transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(212,255,0,1)]">
              Enquire
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-wsl-blue focus:outline-none p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-wsl-neon border-b-2 border-black absolute w-full top-20 left-0">
          <div className="px-4 pt-4 pb-8 space-y-2 flex flex-col items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 text-2xl font-black uppercase tracking-tight
                  ${isActive(link.path) ? 'text-wsl-blue underline decoration-4 underline-offset-4' : 'text-black hover:text-wsl-blue'}
                `}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;