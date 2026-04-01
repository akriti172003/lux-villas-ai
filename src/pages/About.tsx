import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Globe, Star, Award } from 'lucide-react';

export const About = () => {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="micro-label">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-serif mt-6 leading-tight">
              The Art of <br />
              <span className="italic">Exceptional Living</span>
            </h1>
            <p className="text-white/50 mt-8 text-xl leading-relaxed">
              Founded in 2018, LuxVillas was born from a simple realization: true luxury isn't just about the property—it's about the feeling of being completely understood.
            </p>
            <p className="text-white/50 mt-6 text-lg leading-relaxed">
              We travel the globe to hand-select only the most extraordinary homes, ensuring every villa in our collection meets our rigorous standards for design, location, and soul.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-full overflow-hidden border border-white/10 p-4">
              <img 
                src="https://picsum.photos/seed/about/1000/1000" 
                alt="Luxury Lifestyle" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 glass-card p-8 max-w-[240px]">
              <span className="text-4xl font-serif block mb-2">120+</span>
              <span className="micro-label">Exclusive Properties Worldwide</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-24 border-y border-white/10">
          {[
            { icon: ShieldCheck, title: 'Vetted Quality', desc: 'Every villa is personally inspected by our team.' },
            { icon: Globe, title: 'Global Reach', desc: 'Curated stays in over 25 iconic destinations.' },
            { icon: Star, title: 'Personalized', desc: 'Dedicated concierge for every single booking.' },
            { icon: Award, title: 'Award Winning', desc: 'Recognized as the leader in luxury villa rentals.' },
          ].map((item, i) => (
            <div key={item.title} className="space-y-4">
              <item.icon className="w-8 h-8 text-white/40" />
              <h3 className="text-xl font-serif italic">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
