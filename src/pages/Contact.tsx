import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="micro-label">Get in Touch</span>
            <h1 className="text-5xl md:text-7xl font-serif mt-6 italic">Let's start your <br />journey</h1>
            <p className="text-white/50 mt-8 text-xl leading-relaxed max-w-md">
              Our travel specialists are available 24/7 to help you plan your next extraordinary escape.
            </p>

            <div className="mt-16 space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 glass-card flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <span className="micro-label text-[8px]">Email us</span>
                  <p className="text-lg">concierge@luxvillas.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 glass-card flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <span className="micro-label text-[8px]">Call us</span>
                  <p className="text-lg">+1 (888) LUX-STAY</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 glass-card flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <span className="micro-label text-[8px]">Headquarters</span>
                  <p className="text-lg">Mayfair, London, UK</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="micro-label text-[8px]">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border-b border-white/10 py-3 focus:outline-none focus:border-white transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="micro-label text-[8px]">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border-b border-white/10 py-3 focus:outline-none focus:border-white transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="micro-label text-[8px]">Interested Destination</label>
                <select className="w-full bg-white/5 border-b border-white/10 py-3 focus:outline-none focus:border-white transition-colors appearance-none">
                  <option className="bg-black">Select a region</option>
                  <option className="bg-black">Mediterranean</option>
                  <option className="bg-black">Southeast Asia</option>
                  <option className="bg-black">Swiss Alps</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="micro-label text-[8px]">Your Message</label>
                <textarea rows={4} className="w-full bg-white/5 border-b border-white/10 py-3 focus:outline-none focus:border-white transition-colors resize-none" />
              </div>
              <button className="luxury-button w-full bg-white text-black flex items-center justify-center gap-2">
                <span>Send Inquiry</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
};
