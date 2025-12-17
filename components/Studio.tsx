
import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Monitor, Zap } from 'lucide-react';

const Studio: React.FC = () => {
  const equipment = [
    { icon: <Monitor className="w-6 h-6" />, name: 'Universal Audio Apollo' },
    { icon: <Radio className="w-6 h-6" />, name: 'Vintage Neumann U87s' },
    { icon: <Zap className="w-6 h-6" />, name: 'SSL Duality Console' },
  ];

  return (
    <section id="studio" className="py-24 md:py-40 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1200" 
                alt="Mixing Suite" 
                className="rounded-[2.5rem] shadow-2xl border border-white/5 brightness-50 group-hover:brightness-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay group-hover:opacity-0 transition-opacity rounded-[2.5rem]"></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 md:gap-6 mt-6">
              <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600" className="rounded-3xl border border-white/5 shadow-lg brightness-50 hover:brightness-100 transition-all" alt="Microphone Setup" />
              <img src="https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=600" className="rounded-3xl border border-white/5 shadow-lg brightness-50 hover:brightness-100 transition-all" alt="Vocal Booth" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-10 md:space-y-12"
          >
            <div className="inline-block px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/5">
              <span className="text-blue-400 text-xs md:text-sm font-black tracking-widest uppercase">The Infinity Suite</span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-display font-bold leading-tight text-white">
              Built for <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500">Pure Fidelity.</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light">
              Acoustically treated to zero-resonance. Our spaces are engineered to capture the most minute details of your performance.
            </p>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Industry Standard Gear:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {equipment.map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 text-slate-300">
                    <div className="text-blue-400">{item.icon}</div>
                    <span className="text-base md:text-lg font-medium">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#booking"
              className="inline-block px-10 py-5 bg-blue-600 hover:bg-blue-500 rounded-full font-black text-xs md:text-sm uppercase tracking-widest text-white transition-all shadow-xl shadow-blue-600/20"
            >
              Reserve Studio Time
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Studio;
