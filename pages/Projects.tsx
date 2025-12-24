import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Hatimi Retreats",
      category: "Hospitality",
      description: "Full social media revamp showcasing serenity.",
      image: "https://picsum.photos/800/800?random=10",
      size: "large"
    },
    {
      title: "Urban Bites",
      category: "Food & Beverage",
      description: "Trendy reels that increased footfall by 40%.",
      image: "https://picsum.photos/800/600?random=11",
      size: "small"
    },
    {
      title: "TechFlow Systems",
      category: "B2B Tech",
      description: "LinkedIn thought leadership campaign.",
      image: "https://picsum.photos/800/600?random=12",
      size: "small"
    },
    {
      title: "Neon Gym",
      category: "Fitness",
      description: "High-energy video production.",
      image: "https://picsum.photos/800/1000?random=13",
      size: "tall"
    },
    {
      title: "Luxe Interiors",
      category: "Real Estate",
      description: "Elegant carousel designs.",
      image: "https://picsum.photos/800/600?random=14",
      size: "small"
    },
    {
      title: "Green Earth",
      category: "Non-Profit",
      description: "Story-driven sustainability campaign.",
      image: "https://picsum.photos/800/600?random=15",
      size: "small"
    }
  ];

  return (
    <div className="bg-wsl-dark min-h-screen pt-32 pb-20 px-4 md:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter">WORK</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A showcase of bold ideas, loud executions, and brands that refused to blend in.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative cursor-pointer ${project.size === 'large' ? 'md:col-span-2' : ''}`}
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                <div className={`w-full ${project.size === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'} ${project.size === 'large' ? 'aspect-[21/9]' : ''} overflow-hidden`}>
                     <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
                    />
                </div>
                
                {/* Overlay Content */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                    <h3 className="text-3xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h3>
                    <p className="text-wsl-neon font-medium mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.category}</p>
                    <div className="p-4 rounded-full border border-white hover:bg-white hover:text-black transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100">
                         <ExternalLink size={24} />
                    </div>
                </div>
              </div>
              
              <div className="mt-4 flex justify-between items-start opacity-70 group-hover:opacity-100 transition-opacity">
                 <h4 className="text-xl font-bold">{project.title}</h4>
                 <span className="text-sm uppercase tracking-wider text-gray-500">{project.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;