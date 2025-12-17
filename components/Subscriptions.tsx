
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PRICING_PLANS } from '../constants';
import { Check } from 'lucide-react';

const Subscriptions: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="subscriptions" className="py-24 md:py-52 relative bg-black">
      {/* Mesh Glow Background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[50%] bg-blue-900/5 blur-[150px] -z-10 rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-32 gap-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[1] text-white">
              Membership <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500">Privileges.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light">Choose a plan that scales with your ambition. Unlock 24/7 access and expert mentorship.</p>
          </div>
          
          <div className="flex items-center bg-white/5 border border-white/10 p-2 rounded-3xl self-start shadow-2xl backdrop-blur-xl">
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-8 md:px-10 py-3 md:py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${!isYearly ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`px-8 md:px-10 py-3 md:py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${isYearly ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-16">
          {PRICING_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`relative p-10 md:p-12 rounded-[3.5rem] transition-all duration-500 ${
                plan.isPopular 
                ? 'bg-gradient-to-b from-blue-900/20 via-slate-900 to-black border border-blue-600/50 shadow-2xl scale-105 z-10' 
                : 'bg-white/5 border border-white/5 hover:bg-white/10'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-xl">
                  Recommended
                </div>
              )}
              
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-8 text-white">{plan.name}</h3>
              
              <div className="mb-10">
                <span className="text-5xl md:text-6xl font-black text-white">₹{isYearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}</span>
                <span className="text-slate-500 text-xl font-light ml-2">/{isYearly ? 'yr' : 'mo'}</span>
              </div>
              
              <div className="h-px bg-white/5 mb-10"></div>
              
              <ul className="space-y-6 md:space-y-8 mb-12 md:mb-16">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center space-x-4 text-slate-300 text-base md:text-lg font-light">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-5 md:py-6 rounded-3xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all duration-500 active:scale-95 ${
                  plan.isPopular 
                  ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl' 
                  : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                Join the Soulfull Movement
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subscriptions;
