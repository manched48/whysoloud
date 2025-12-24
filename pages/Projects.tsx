import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Hatimi Retreats",
      category: "Hospitality",
      description: "Full social media revamp, showcasing the serenity and luxury of the retreat.",
      image: "https://picsum.photos/800/600?random=10"
    },
    {
      title: "Urban Bites",
      category: "Food & Beverage",
      description: "Trendy reels and mouth-watering photography that increased footfall by 40%.",
      image: "https://picsum.photos/800/600?random=11"
    },
    {
      title: "TechFlow Systems",
      category: "B2B Tech",
      description: "LinkedIn thought leadership campaign and corporate branding identity.",
      image: "https://picsum.photos/800/600?random=12"
    },
    {
      title: "Neon Gym",
      category: "Fitness",
      description: "High-energy video production and influencer collaboration management.",
      image: "https://picsum.photos/800/600?random=13"
    },
    {
      title: "Luxe Interiors",
      category: "Real Estate",
      description: "Elegant carousel designs and virtual tour video edits.",
      image: "https://picsum.photos/800/600?random=14"
    },
    {
      title: "Green Earth",
      category: "Non-Profit",
      description: "Story-driven campaign focusing on sustainability and impact.",
      image: "https://picsum.photos/800/600?random=15"
    }
  ];

  return (
    <div className="bg-white min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-6xl md:text-8xl font-black mb-6">Past Projects</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            A curated selection of brands we've helped find their voice and amplify their presence in the digital noise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-none border-2 border-black bg-black">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-wsl-neon p-4 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <ExternalLink className="w-8 h-8 text-black" />
                    </div>
                </div>
              </div>
              <div className="pt-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-3xl font-bold">{project.title}</h3>
                    <span className="px-3 py-1 bg-gray-100 text-xs font-bold uppercase tracking-wider text-gray-500 border border-gray-200">
                        {project.category}
                    </span>
                </div>
                <p className="text-gray-600 font-medium">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;