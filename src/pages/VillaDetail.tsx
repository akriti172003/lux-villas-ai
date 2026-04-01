import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Star, MapPin, Users, Bed, Bath, 
  Wifi, Wind, Coffee, Shield, Calendar, Share2, Heart, Compass, Loader2 
} from 'lucide-react';
import { motion } from 'motion/react';
import { VILLAS } from '../data';
import { Villa } from '../types';

export const VillaDetail = () => {
  const { id } = useParams();
  const [villa, setVilla] = useState<Villa | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  useEffect(() => {
    const found = VILLAS.find(v => v.id === id);
    if (found) {
      setVilla(found);
      setFormData(prev => ({ ...prev, guests: Math.min(2, found.guests) }));
    }
    window.scrollTo(0, 0);
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (!villa) return <div className="h-screen flex items-center justify-center">Villa not found</div>;

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-12">
          <Link to="/" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="micro-label">Back to collection</span>
          </Link>
          <div className="flex items-center gap-4">
            <button className="glass-card p-3 hover:bg-white/10 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="glass-card p-3 hover:bg-white/10 transition-colors">
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-4">
               <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span className="text-sm font-bold">{villa.rating}</span>
              </div>
              <span className="text-white/30">•</span>
              <span className="text-sm text-white/50">{villa.reviews} reviews</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">{villa.name}</h1>
            <div className="flex items-center gap-2 text-white/50 mb-8">
              <MapPin className="w-4 h-4" />
              <span className="text-lg">{villa.location}</span>
            </div>
            
            <div className="grid grid-cols-3 gap-8 py-8 border-y border-white/10">
              <div className="space-y-1">
                <span className="micro-label text-[8px]">Guests</span>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-white/50" />
                  <span className="text-xl font-medium">{villa.guests}</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="micro-label text-[8px]">Bedrooms</span>
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-white/50" />
                  <span className="text-xl font-medium">{villa.bedrooms}</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="micro-label text-[8px]">Bathrooms</span>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-white/50" />
                  <span className="text-xl font-medium">{villa.bathrooms}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-3xl">
              <img 
                src={villa.images[selectedImage]} 
                alt={villa.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {villa.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-white' : 'border-transparent opacity-50'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-serif mb-6 italic">The Experience</h2>
              <p className="text-white/60 text-lg leading-relaxed">
                {villa.description}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif mb-8 italic">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {villa.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 text-white/70">
                    <div className="w-10 h-10 glass-card flex items-center justify-center">
                      {amenity.includes('WiFi') && <Wifi className="w-4 h-4" />}
                      {amenity.includes('Pool') && <Wind className="w-4 h-4" />}
                      {amenity.includes('View') && <Compass className="w-4 h-4" />}
                      {amenity.includes('Kitchen') && <Coffee className="w-4 h-4" />}
                      {!['WiFi', 'Pool', 'View', 'Kitchen'].some(k => amenity.includes(k)) && <Shield className="w-4 h-4" />}
                    </div>
                    <span className="text-sm font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="glass-card p-8 sticky top-32">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif mb-4 italic">Inquiry Sent</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Thank you for your interest in {villa.name}. Our concierge will contact you at {formData.email} within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="luxury-button mt-8 w-full"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <span className="text-3xl font-serif">${villa.price}</span>
                      <span className="text-white/50 text-sm"> / night</span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-3 h-3 fill-yellow-500" />
                      <span className="text-xs font-bold">{villa.rating}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="micro-label text-[8px]">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your Name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="micro-label text-[8px]">Email Address</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="micro-label text-[8px]">Check-in</label>
                        <div className="relative">
                          <input 
                            required
                            type="date" 
                            name="checkIn"
                            value={formData.checkIn}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors appearance-none"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="micro-label text-[8px]">Check-out</label>
                        <div className="relative">
                          <input 
                            required
                            type="date" 
                            name="checkOut"
                            value={formData.checkOut}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors appearance-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="micro-label text-[8px]">Guests</label>
                      <select 
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors appearance-none"
                      >
                        {[...Array(villa.guests)].map((_, i) => (
                          <option key={i + 1} value={i + 1} className="bg-black">
                            {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="luxury-button w-full bg-white text-black py-5 mt-4 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        'Inquire Now'
                      )}
                    </button>
                  </form>

                  <p className="text-center text-[10px] text-white/30 uppercase tracking-widest mt-4">No payment required yet</p>
                </>
              )}
              
              {!isSubmitted && (
                <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Base rate</span>
                    <span>${villa.price} / night</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Service fee</span>
                    <span>Included</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};


const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6"/>
  </svg>
);
