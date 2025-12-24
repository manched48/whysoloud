import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Video, Target, Camera, Zap, BarChart2, Layers, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const services = [
    {
      id: "01",
      title: "Brand Strategy",
      desc: "We decode your market and craft a roadmap that aligns your brand's voice with audience desires, ensuring you don't just speak, but resonate.",
      icon: <Target className="w-8 h-8 text-white" />
    },
    {
      id: "02",
      title: "Video Production",
      desc: "From high-energy reels to cinematic brand stories, we produce video content that stops the scroll and captures attention instantly.",
      icon: <Video className="w-8 h-8 text-white" />
    },
    {
      id: "03",
      title: "Creative Direction",
      desc: "We define the aesthetic universe of your brand, ensuring every pixel, color, and font choice communicates your unique identity.",
      icon: <Camera className="w-8 h-8 text-white" />
    },
    {
      id: "04",
      title: "Social Management",
      desc: "Active community engagement, daily stories, and real-time interaction to build a living, breathing fanbase around your brand.",
      icon: <Zap className="w-8 h-8 text-white" />
    },
    {
      id: "05",
      title: "Visual Design",
      desc: "Bold typography, striking layouts, and thumb-stopping graphics created to convey your message at a glance.",
      icon: <Layers className="w-8 h-8 text-white" />
    },
    {
      id: "06",
      title: "Campaign Execution",
      desc: "Launching products, events, or ideas with precision timing and platform-specific optimization for maximum impact.",
      icon: <Clock className="w-8 h-8 text-white" />
    },
    {
      id: "07",
      title: "Analytics & Growth",
      desc: "We don't just make noise; we measure it. Detailed reporting on performance, growth, and audience insights.",
      icon: <BarChart2 className="w-8 h-8 text-white" />
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="min-h-[85vh] bg-wsl-neon flex items-center justify-center relative overflow-hidden p-6">
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-300 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob"></div>
        <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-green-300 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-2000"></div>

        <motion.div 
          className="max-w-6xl w-full z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8">
             <motion.div 
               initial={{ rotate: -5, scale: 0.9 }}
               animate={{ rotate: 0, scale: 1 }}
               transition={{ type: "spring", stiffness: 200 }}
               className="inline-block"
             >
               <h1 className="font-black text-6xl md:text-8xl lg:text-9xl leading-none tracking-tighter text-black drop-shadow-xl">
                 Why<span className="block ml-12 md:ml-24">So</span><span className="block ml-24 md:ml-48">Loud</span>
               </h1>
             </motion.div>
          </div>
          
          <div className="mt-12 border-t-4 border-black pt-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-black max-w-3xl">
              We Make Brands<br />Impossible To Ignore.
            </h2>
            <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <p className="text-xl font-medium text-black/80 max-w-md">
                We are a creative agency that turns quiet businesses into roaring brands. Bold strategies, loud creatives, and results that speak for themselves.
              </p>
              <Link to="/contact" className="group flex items-center gap-4 bg-black text-white px-8 py-4 text-xl font-bold hover:bg-wsl-blue transition-colors">
                Start a Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 md:px-12 bg-white max-w-7xl mx-auto">
        <div className="mb-16 border-b-2 border-gray-200 pb-4">
           <h2 className="text-5xl md:text-7xl font-bold text-black tracking-tight mb-4">What We Do</h2>
           <p className="text-gray-500 text-lg uppercase tracking-widest font-bold">Services & Expertise</p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              className="group"
            >
              <div className="flex items-start justify-between mb-6 border-b-2 border-black pb-2">
                <h3 className="text-2xl font-bold text-black group-hover:text-wsl-blue transition-colors">{service.title}</h3>
                <span className="text-xl font-black text-gray-300 group-hover:text-wsl-blue transition-colors">#{service.id}</span>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-16 h-16 bg-wsl-red rounded-xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-y-1 group-hover:shadow-none transition-all">
                  {service.icon}
                </div>
                <p className="text-gray-700 font-medium leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Mini CTA */}
      <section className="bg-black py-20 px-6 text-center">
        <h2 className="text-white text-4xl md:text-6xl font-bold mb-8">Ready to get loud?</h2>
        <Link to="/contact" className="inline-block bg-wsl-neon text-black text-xl font-bold px-10 py-4 hover:scale-105 transition-transform">
          Let's Talk
        </Link>
      </section>
    </div>
  );
};

export default Home;