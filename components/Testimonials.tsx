
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-40 relative overflow-hidden bg-black">
      {/* Side mesh glow */}
      <div className="absolute top-1/2 left-0 w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">Voices of the <span className="text-blue-500">Stars</span></h2>
        </div>

        <div className="relative h-[500px] md:h-[450px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="absolute inset-0 flex flex-col items-center text-center px-4"
            >
              <div className="mb-10 md:mb-12 relative">
                <div className="absolute -top-8 -left-8 text-blue-500/20">
                  <Quote className="w-20 h-20 md:w-24 md:h-24 fill-current" />
                </div>
                <img 
                  src={TESTIMONIALS[active].image} 
                  alt={TESTIMONIALS[active].name} 
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.4)] object-cover relative z-10"
                />
              </div>
              <p className="text-xl md:text-3xl italic text-slate-300 mb-10 md:mb-12 max-w-3xl leading-relaxed font-light">
                "{TESTIMONIALS[active].content}"
              </p>
              <h4 className="font-display font-bold text-2xl mb-1 text-white">{TESTIMONIALS[active].name}</h4>
              <span className="text-[10px] uppercase tracking-[0.3em] text-blue-400 font-black">{TESTIMONIALS[active].role}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center space-x-4">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? 'bg-blue-500 w-12' : 'bg-white/10 w-4 hover:bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
