import React, { useState, useEffect } from 'react';
import { Hero } from '../components/Hero';
import { FilterBar } from '../components/FilterBar';
import { VillaGrid } from '../components/VillaGrid';
import { VILLAS } from '../data';
import { motion } from 'motion/react';

export const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <Hero />
      <FilterBar onFilterChange={() => {}} />
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="micro-label">Featured Stays</span>
            <h2 className="text-4xl font-serif mt-2 italic">Handpicked for you</h2>
          </motion.div>
        </div>
        
        <VillaGrid villas={VILLAS} isLoading={isLoading} />
      </section>

      {/* Newsletter / CTA */}
      <section className="py-32 bg-white/5 border-y border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="micro-label mb-6 block">Stay Inspired</span>
          <h2 className="text-5xl font-serif mb-8">Join the inner circle</h2>
          <p className="text-white/50 mb-12 max-w-xl mx-auto leading-relaxed">
            Get exclusive access to private listings, travel insights, and early booking privileges.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border border-white/20 rounded-full px-8 py-4 w-full md:w-96 focus:outline-none focus:border-white transition-colors"
            />
            <button className="luxury-button bg-white text-black border-none">Subscribe</button>
          </div>
        </div>
      </section>
    </main>
  );
};
