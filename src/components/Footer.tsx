import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <Link to="/" className="flex items-center gap-2 group">
            <Compass className="w-8 h-8 text-white group-hover:rotate-45 transition-transform duration-500" />
            <span className="text-xl font-serif tracking-widest uppercase">LuxVillas</span>
          </Link>
          <p className="text-white/50 max-w-sm leading-relaxed">
            Redefining the art of travel through a curated collection of the world's most extraordinary private estates.
          </p>
          <div className="flex items-center gap-6">
            <Instagram className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
            <Twitter className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
            <Facebook className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="micro-label">Collection</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li><Link to="#" className="hover:text-white transition-colors">Europe</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Asia</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Americas</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Private Islands</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="micro-label">Company</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li><Link to="#" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Press</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] text-white/30 uppercase tracking-widest">© 2026 LuxVillas International. All rights reserved.</p>
        <div className="flex gap-8 text-[10px] text-white/30 uppercase tracking-widest">
          <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};
