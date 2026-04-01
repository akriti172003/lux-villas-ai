import React from 'react';
import { VillaCard } from './VillaCard';
import { Villa } from '../types';

interface VillaGridProps {
  villas: Villa[];
  isLoading?: boolean;
}

export const VillaGrid = ({ villas, isLoading }: VillaGridProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto px-6 py-12">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="animate-pulse space-y-4">
            <div className="aspect-[4/5] bg-white/5 rounded-2xl" />
            <div className="h-6 bg-white/5 rounded w-3/4" />
            <div className="h-4 bg-white/5 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto px-6 py-12">
      {villas.map((villa, index) => (
        <VillaCard key={villa.id} villa={villa} index={index} />
      ))}
    </div>
  );
};
