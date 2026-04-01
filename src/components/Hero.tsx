import React from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax effect simulation */}
      <motion.div 
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://picsum.photos/seed/luxuryvilla/1920/1080" 
          alt="Luxury Villa" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="micro-label mb-4 block">Curated Collection 2026</span>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
            Escape to <br />
            <span className="italic">Pure Luxury</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 items-center justify-center"
        >
          <div className="glass-card flex items-center px-6 py-4 w-full md:w-auto gap-4">
            <Search className="w-5 h-5 text-white/50" />
            <input 
              type="text" 
              placeholder="Where to next?" 
              className="bg-transparent border-none outline-none text-white placeholder:text-white/30 w-full md:w-64"
            />
          </div>
          <button className="luxury-button bg-white text-black border-none px-12 py-5">
            Explore
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="micro-label text-[8px]">Scroll to discover</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};
