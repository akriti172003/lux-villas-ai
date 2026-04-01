import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Utensils, Waves, Ship, Camera, Heart } from 'lucide-react';

const experiences = [
  {
    title: 'Private Chef',
    desc: 'Bespoke culinary journeys prepared in your villa by world-class chefs.',
    icon: Utensils,
    image: 'https://picsum.photos/seed/chef/800/1000'
  },
  {
    title: 'Yacht Charter',
    desc: 'Explore hidden coves and crystal waters on a private luxury vessel.',
    icon: Ship,
    image: 'https://picsum.photos/seed/yacht/800/1000'
  },
  {
    title: 'Wellness & Spa',
    desc: 'Rejuvenating treatments and yoga sessions in the privacy of your retreat.',
    icon: Waves,
    image: 'https://picsum.photos/seed/spa/800/1000'
  },
  {
    title: 'Local Discovery',
    desc: 'Curated tours and exclusive access to the most authentic local secrets.',
    icon: Camera,
    image: 'https://picsum.photos/seed/tour/800/1000'
  }
];

export const Experiences = () => {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="micro-label">Beyond the Stay</span>
          <h1 className="text-5xl md:text-7xl font-serif mt-4 italic">Tailored Experiences</h1>
          <p className="text-white/50 mt-6 max-w-2xl mx-auto text-lg">
            We don't just provide a place to sleep; we curate moments that stay with you forever. Every stay is a blank canvas for your perfect story.
          </p>
        </motion.div>

        <div className="space-y-32">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}
            >
              <div className="flex-1 space-y-8">
                <div className="w-16 h-16 glass-card flex items-center justify-center">
                  <exp.icon className="w-8 h-8 text-white/70" />
                </div>
                <h2 className="text-4xl md:text-5xl font-serif italic">{exp.title}</h2>
                <p className="text-xl text-white/50 leading-relaxed max-w-md">
                  {exp.desc}
                </p>
                <button className="luxury-button">Inquire Now</button>
              </div>
              <div className="flex-1 w-full">
                <div className="aspect-[4/5] overflow-hidden rounded-[40px]">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
