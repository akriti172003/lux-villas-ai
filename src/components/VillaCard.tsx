import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Villa } from '../types';

interface VillaCardProps {
  villa: Villa;
  index: number;
  key?: string | number;
}

export const VillaCard = ({ villa, index }: VillaCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/villa/${villa.id}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-4">
          <img 
            src={villa.images[0]} 
            alt={villa.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="absolute top-4 right-4 glass-card px-3 py-1 flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-bold">{villa.rating}</span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
             <button className="luxury-button w-full bg-white text-black">View Details</button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-serif group-hover:text-white/70 transition-colors">{villa.name}</h3>
            <span className="text-lg font-medium">${villa.price}<span className="text-xs text-white/50 font-normal"> / night</span></span>
          </div>
          
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{villa.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{villa.guests} guests</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
