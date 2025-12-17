
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, PlayCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 md:pt-40 md:pb-52 overflow-hidden bg-black">
      {/* Dynamic Background Mesh Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-blue-900/20 blur-[180px] rounded-full"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-purple-900/15 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "circOut" }}
        >
          <div className="inline-flex items-center space-x-3 px-5 py-2 mb-8 md:mb-12 rounded-full border border-blue-500/20 bg-blue-500/5 backdrop-blur-xl">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
            <span className="text-blue-400 text-[10px] md:text-xs font-black tracking-[0.3em] uppercase">Find Your Resonance</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-[1] tracking-tight mb-8 md:mb-10 text-white">
            Find Your <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 pb-2 block">
              Musical Soul
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-400 mb-10 md:mb-14 max-w-xl leading-relaxed font-light">
            An elite sanctuary for professional recording and premium music education. Master your sound in an environment built for perfection.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8">
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="#booking"
              className="px-10 md:px-12 py-5 md:py-6 bg-blue-600 rounded-2xl font-black text-lg md:text-xl shadow-[0_20px_50px_rgba(37,99,235,0.3)] text-center flex items-center justify-center space-x-3 text-white transition-all hover:bg-blue-500"
            >
              <span>Book Session</span>
              <ChevronRight className="w-6 h-6" />
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="#courses"
              className="px-10 md:px-12 py-5 md:py-6 border border-white/10 hover:border-blue-400/50 bg-white/5 backdrop-blur-xl rounded-2xl font-black text-lg md:text-xl text-center flex items-center justify-center space-x-3 transition-all text-white"
            >
              <PlayCircle className="w-6 h-6 text-blue-400" />
              <span>Explore Studio</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="hidden lg:block relative"
        >
          <div className="relative rounded-[4rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/10 group">
            <img 
              src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200" 
              alt="Elite Recording Console" 
              className="w-full object-cover h-[750px] brightness-75 group-hover:brightness-100 transition-all duration-1000 scale-110 group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            
            <div className="absolute bottom-16 left-16 right-16">
              <div className="glass p-10 rounded-[2.5rem] border border-white/10 shadow-2xl transition-all cursor-default group-hover:bg-white/10">
                <div className="flex items-center space-x-5 mb-4">
                  <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping"></div>
                  <span className="text-xs font-black uppercase tracking-widest text-blue-400">Live Recording</span>
                </div>
                <h3 className="font-display font-bold text-4xl mb-2 text-white">Suite A: Infinity</h3>
                <p className="text-slate-400 font-medium">Equipped with SSL Duality Console</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
