import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Target, Video, Zap, MousePointer2, Box, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import Marquee from '../components/Marquee';

const Home: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="w-full bg-wsl-dark text-white overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-wsl-blue/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-wsl-neon/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="z-10 text-center max-w-7xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="mb-6 flex justify-center">
            <span className="px-4 py-1 rounded-full border border-white/20 bg-white/5 text-sm uppercase tracking-widest text-wsl-neon backdrop-blur-md">
              Creative Digital Agency
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="font-black text-[12vw] leading-[0.85] tracking-tighter mix-blend-overlay text-white opacity-90 mb-8">
            WHY SO<br/>
            <span className="text-wsl-neon mix-blend-normal opacity-100">LOUD?</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light mb-12">
            We build brands that refuse to whisper. A digital design agency crafting high-decibel strategies for the modern web.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to="/projects" className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden">
              <span className="relative z-10 group-hover:text-white transition-colors">View Our Work</span>
              <div className="absolute inset-0 bg-wsl-blue transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </Link>
            <Link to="/contact" className="text-white font-medium hover:text-wsl-neon transition-colors flex items-center gap-2">
              Start a project <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE SECTION */}
      <section className="py-12 bg-wsl-neon text-black rotate-1 scale-105 border-y-4 border-black z-20 relative">
        <Marquee text="STRATEGY • DESIGN • CONTENT • GROWTH" />
      </section>

      {/* INTRO TEXT */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-6">
              WE DON'T JUST <span className="text-wsl-blue">POST</span>.<br/>
              WE <span className="text-outline">PERFORM</span>.
            </h2>
          </div>
          <div>
            <p className="text-2xl text-gray-400 leading-relaxed">
              In a digital world full of noise, <span className="text-white font-bold">being loud isn't enough</span>. You need to be clear. We combine razor-sharp strategy with brutalist creativity to cut through the clutter.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              <div>
                <h3 className="text-4xl font-black text-wsl-neon">50+</h3>
                <p className="text-sm text-gray-500 uppercase mt-1">Clients</p>
              </div>
              <div>
                <h3 className="text-4xl font-black text-wsl-neon">100M+</h3>
                <p className="text-sm text-gray-500 uppercase mt-1">Impressions</p>
              </div>
              <div>
                <h3 className="text-4xl font-black text-wsl-neon">24/7</h3>
                <p className="text-sm text-gray-500 uppercase mt-1">Creativity</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID SERVICES */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
           <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">OUR EXPERTISE</h2>
           <Link to="/contact" className="hidden md:block text-wsl-neon border-b border-wsl-neon pb-1 hover:text-white hover:border-white transition-colors">See all services</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[600px]">
          {/* Card 1: Large Left */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-[#111] to-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
              <Target className="w-12 h-12 text-wsl-blue" />
            </div>
            <div className="h-full flex flex-col justify-end">
              <h3 className="text-4xl font-bold mb-2 text-white">Brand Strategy</h3>
              <p className="text-gray-400 max-w-md">We decode your market position and architect a voice that resonates. From logo design to full brand bibles.</p>
            </div>
            <div className="absolute inset-0 bg-wsl-blue/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </motion.div>

          {/* Card 2: Top Right */}
          <motion.div 
             whileHover={{ scale: 0.98 }}
             className="bg-[#111] rounded-3xl p-8 border border-white/10 group relative overflow-hidden"
          >
             <Video className="w-8 h-8 text-wsl-neon mb-4" />
             <h3 className="text-2xl font-bold mb-2">Video Production</h3>
             <p className="text-sm text-gray-400">Cinematic storytelling that stops the scroll.</p>
             <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-wsl-neon rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
          </motion.div>

          {/* Card 3: Bottom Right */}
          <motion.div 
             whileHover={{ scale: 0.98 }}
             className="bg-[#111] rounded-3xl p-8 border border-white/10 group relative overflow-hidden"
          >
             <Zap className="w-8 h-8 text-wsl-red mb-4" />
             <h3 className="text-2xl font-bold mb-2">Social Growth</h3>
             <p className="text-sm text-gray-400">Community management & viral campaigns.</p>
             <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-wsl-red rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
          </motion.div>
        </div>

        {/* Second Row of Bento (Optional expansion) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
           <div className="bg-[#111] rounded-3xl p-6 border border-white/10 flex flex-col items-center text-center hover:bg-white/5 transition-colors">
              <MousePointer2 className="mb-4 text-white" />
              <h4 className="font-bold">UI/UX Design</h4>
           </div>
           <div className="bg-[#111] rounded-3xl p-6 border border-white/10 flex flex-col items-center text-center hover:bg-white/5 transition-colors">
              <Box className="mb-4 text-white" />
              <h4 className="font-bold">3D Visuals</h4>
           </div>
           <div className="bg-[#111] rounded-3xl p-6 border border-white/10 flex flex-col items-center text-center hover:bg-white/5 transition-colors">
              <Activity className="mb-4 text-white" />
              <h4 className="font-bold">Analytics</h4>
           </div>
           <div className="bg-[#111] rounded-3xl p-6 border border-white/10 flex flex-col items-center text-center hover:bg-white/5 transition-colors">
              <Star className="mb-4 text-white" />
              <h4 className="font-bold">Copywriting</h4>
           </div>
        </div>
      </section>

      {/* SELECTED WORKS PREVIEW */}
      <section className="py-24 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter">RECENT<br/>WORK</h2>
            <Link to="/projects" className="w-24 h-24 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300">
               <ArrowRight size={32} />
            </Link>
          </div>
          
          <div className="space-y-24">
            {/* Project 1 */}
            <div className="group cursor-pointer">
              <div className="w-full h-[60vh] bg-gray-200 overflow-hidden rounded-2xl mb-6 relative">
                 <img src="https://picsum.photos/1600/900?random=1" alt="Hatimi Retreats" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-end border-b border-black pb-4">
                <div>
                  <h3 className="text-4xl font-bold mb-2">Hatimi Retreats</h3>
                  <p className="text-xl text-gray-600">Hospitality • Rebranding</p>
                </div>
                <span className="text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">2024</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group cursor-pointer">
              <div className="w-full h-[60vh] bg-gray-200 overflow-hidden rounded-2xl mb-6 relative">
                 <img src="https://picsum.photos/1600/900?random=2" alt="Neon Gym" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-end border-b border-black pb-4">
                <div>
                  <h3 className="text-4xl font-bold mb-2">Neon Gym</h3>
                  <p className="text-xl text-gray-600">Fitness • Social Campaign</p>
                </div>
                 <span className="text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">2023</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 px-6 bg-wsl-neon text-black text-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-[10vw] font-black leading-none tracking-tighter mb-8">
            LET'S GET<br/>LOUD.
          </h2>
          <Link to="/contact" className="inline-block px-12 py-6 bg-black text-white text-2xl font-bold rounded-full hover:scale-105 transition-transform duration-300">
            Start Your Project
          </Link>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <Marquee text="CONTACT US •" className="rotate-45 scale-150 origin-center" />
        </div>
      </section>

    </div>
  );
};

export default Home;