import React from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';

interface FilterBarProps {
  onFilterChange: (filters: any) => void;
}

export const FilterBar = ({ onFilterChange }: FilterBarProps) => {
  return (
    <div className="sticky top-24 z-40 bg-black/50 backdrop-blur-md py-6 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-8 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
          {['All Villas', 'Heritage', 'Beachfront', 'Himalayas', 'Backwaters'].map((category) => (
            <button 
              key={category}
              className="micro-label whitespace-nowrap hover:text-white transition-colors pb-1 border-b border-transparent hover:border-white/30"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="glass-card flex items-center px-4 py-2 flex-1 md:flex-none">
            <Search className="w-4 h-4 text-white/30 mr-3" />
            <input 
              type="text" 
              placeholder="Search destination..." 
              className="bg-transparent border-none outline-none text-xs text-white placeholder:text-white/30 w-full"
            />
          </div>
          
          <button className="glass-card p-2 hover:bg-white/10 transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
          </button>
          
          <div className="glass-card flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-white/10 transition-colors">
            <span className="text-xs font-medium">Sort by</span>
            <ChevronDown className="w-3 h-3 text-white/50" />
          </div>
        </div>
      </div>
    </div>
  );
};
