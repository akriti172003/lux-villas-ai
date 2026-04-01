import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const regions = [
  { name: 'Royal Rajasthan', count: 42, image: 'https://picsum.photos/seed/rajasthan/800/600' },
  { name: 'Goa Coastline', count: 28, image: 'https://picsum.photos/seed/goa-beach/800/600' },
  { name: 'Himalayan Peaks', count: 15, image: 'https://picsum.photos/seed/himalayas/800/600' },
  { name: 'Kerala Backwaters', count: 31, image: 'https://picsum.photos/seed/kerala-back/800/600' },
  { name: 'Western Ghats', count: 12, image: 'https://picsum.photos/seed/ghats/800/600' },
  { name: 'Nilgiri Hills', count: 24, image: 'https://picsum.photos/seed/nilgiri/800/600' },
];

export const Destinations = () => {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <span className="micro-label">Explore the World</span>
          <h1 className="text-5xl md:text-7xl font-serif mt-4 italic">Iconic Destinations</h1>
          <p className="text-white/50 mt-6 max-w-2xl text-lg">
            From the sun-drenched shores of the Mediterranean to the serene temples of Kyoto, discover our handpicked collection of the world's most desirable locations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region, i) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl cursor-pointer"
            >
              <img 
                src={region.image} 
                alt={region.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-white/50" />
                  <span className="micro-label text-[8px]">{region.count} Properties</span>
                </div>
                <h3 className="text-3xl font-serif mb-4">{region.name}</h3>
                <Link to="/" className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>View Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
