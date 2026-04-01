import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { VILLAS } from '../data';
import { Villa } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string; recommendations?: Villa[] }[]>([
    { role: 'ai', content: "Welcome to LuxVillas. I'm your personal concierge. Tell me about your dream escape—your budget, preferred mood, or location—and I'll find the perfect match for you." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a luxury villa concierge. Based on the user's request: "${userMessage}", recommend the best villas from this list: ${JSON.stringify(VILLAS.map(v => ({ id: v.id, name: v.name, location: v.location, price: v.price, mood: v.mood })))}. 
        Return a helpful response in plain text, and if you find matches, mention them. I will handle the UI display of the villa cards.`,
        config: {
          systemInstruction: "Be elegant, professional, and helpful. Focus on the luxury experience."
        }
      });

      const aiContent = response.text || "I couldn't find exactly what you're looking for, but here are some of our most popular retreats.";
      
      // Simple logic to find villa IDs mentioned in the response
      const recommendedIds = VILLAS.filter(v => aiContent.toLowerCase().includes(v.name.toLowerCase())).map(v => v.id);
      const recommendations = VILLAS.filter(v => recommendedIds.includes(v.id));

      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: aiContent,
        recommendations: recommendations.length > 0 ? recommendations : undefined
      }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'ai', content: "I apologize, but I'm having trouble connecting to my database. Please feel free to browse our collection manually." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-white text-black rounded-full shadow-2xl flex items-center justify-center group"
      >
        <MessageSquare className="w-6 h-6 group-hover:hidden" />
        <Sparkles className="w-6 h-6 hidden group-hover:block animate-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-28 right-8 z-50 w-[90vw] md:w-[400px] h-[600px] glass-card flex flex-col overflow-hidden shadow-2xl border-white/20"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm uppercase tracking-widest">Concierge</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-white/50 uppercase">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white text-black rounded-tr-none' 
                      : 'bg-white/10 text-white rounded-tl-none border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.recommendations && (
                    <div className="mt-4 w-full space-y-3">
                      <span className="micro-label text-[8px]">Suggested for you</span>
                      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {msg.recommendations.map(villa => (
                          <div key={villa.id} className="min-w-[200px] glass-card p-2 group cursor-pointer">
                            <img src={villa.images[0]} alt={villa.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                            <h4 className="text-xs font-serif truncate">{villa.name}</h4>
                            <p className="text-[10px] text-white/50">${villa.price} / night</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-white/50 text-xs italic">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Concierge is thinking...
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/50">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask for a recommendation..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-white/30 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center disabled:opacity-50 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
