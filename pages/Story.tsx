import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Instagram } from 'lucide-react';

const Story: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-wsl-blue min-h-screen text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        {/* Header */}
        <div className="mb-20 border-b border-white/30 pb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">About Our <br/>Company</h1>
          <p className="text-wsl-neon font-bold text-xl uppercase tracking-widest">The Why So Loud Style</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Main Text Content */}
          <div className="space-y-8 text-lg md:text-2xl font-light leading-relaxed">
            <p>
              We’re a love child of branding and social media, with a strong belief that <strong className="font-bold text-wsl-neon">purpose and identity</strong> help you stand out in the market.
            </p>
            <p>
              It’s not just about showcasing your product—it’s about having a purpose that resonates with your audience. That’s what creates a unique identity, sparks lasting engagement on social media and sets you apart.
            </p>
            <p>
              We help you identify that purpose and build a powerful identity, which then drives a social media strategy that truly connects with your audience.
            </p>
          </div>

          {/* Founders Section */}
          <div className="space-y-12">
            {/* Founder 1 */}
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors">
              <img 
                src="https://picsum.photos/150/150?random=1" 
                alt="Murtaza Shakir" 
                className="w-32 h-32 rounded-full object-cover border-4 border-wsl-neon"
              />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-bold uppercase mb-1">Murtaza Shakir</h3>
                <p className="text-wsl-neon font-medium mb-4">Founder</p>
                <div className="w-full h-px bg-white/30 mb-4"></div>
                <div className="flex items-center justify-center sm:justify-start gap-4">
                  <span className="text-sm opacity-80">@murtaza.shakir</span>
                  <div className="flex gap-2">
                    <a href="#" className="hover:text-wsl-neon transition-colors"><Linkedin size={24} /></a>
                    <a href="#" className="hover:text-wsl-neon transition-colors"><Instagram size={24} /></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder 2 */}
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors">
              <img 
                src="https://picsum.photos/150/150?random=2" 
                alt="Aliasgar Bharmal" 
                className="w-32 h-32 rounded-full object-cover border-4 border-wsl-neon"
              />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-bold uppercase mb-1">Aliasgar Bharmal</h3>
                <p className="text-wsl-neon font-medium mb-4">Co-Founder</p>
                <div className="w-full h-px bg-white/30 mb-4"></div>
                <div className="flex items-center justify-center sm:justify-start gap-4">
                  <span className="text-sm opacity-80">@aliasgarbharmal</span>
                  <div className="flex gap-2">
                    <a href="#" className="hover:text-wsl-neon transition-colors"><Linkedin size={24} /></a>
                    <a href="#" className="hover:text-wsl-neon transition-colors"><Instagram size={24} /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Story;