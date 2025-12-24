import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Story from './pages/Story';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import { AnimatePresence } from 'framer-motion';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-wsl-dark text-white selection:bg-wsl-neon selection:text-black">
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <footer className="bg-black text-white py-12 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
             <div className="mb-6 md:mb-0 text-center md:text-left">
                <h2 className="text-3xl font-black mb-2">WHY SO LOUD</h2>
                <p className="text-gray-500 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
             </div>
             <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-wsl-neon transition-colors">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-wsl-neon transition-colors">LinkedIn</a>
                <a href="#" className="text-gray-400 hover:text-wsl-neon transition-colors">Twitter</a>
             </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;