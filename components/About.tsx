
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Award className="w-6 h-6 text-blue-400" />,
      title: 'Expert Mentors',
      desc: 'Industry veterans who have produced for the world\'s top labels.'
    },
    {
      icon: <Target className="w-6 h-6 text-purple-500" />,
      title: 'Performance DNA',
      desc: 'Curriculum built for the stage. From small rooms to global arenas.'
    },
    {
      icon: <Heart className="w-6 h-6 text-teal-400" />,
      title: 'Soulful Craft',
      desc: 'We nurture the artist within, finding the unique resonance in your sound.'
    }
  ];

  return (
    <section id="about" className="py-24 md:py-52 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10 md:space-y-14"
          >
            <div>
              <h2 className="text-4xl md:text-7xl font-display font-bold leading-[1.1] mb-6 md:mb-10 text-white">
                Crafting Your <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500">
                  Legacy in Sound.
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-slate-400 leading-relaxed mb-8 font-light">
                Since 2018, we have been the sanctuary for artists seeking perfection. We bridge the gap between technical mastery and soulful expression.
              </p>
              <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-light">
                Our state-of-the-art facilities provide the sterile precision needed for world-class recording while maintaining the warm inspiration of a creative hub.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
              {highlights.map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="p-6 md:p-8 rounded-[2.5rem] bg-white/5 border border-white/5 shadow-sm hover:shadow-2xl hover:bg-white/10 transition-all group flex flex-col justify-start items-start min-h-[20rem] md:min-h-[26rem] overflow-hidden"
                >
                  <div className="mb-6 md:mb-8 w-14 h-14 rounded-full bg-white/3 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h6 className="font-black text-lg md:text-xl leading-tight uppercase tracking-wider mb-4 text-white break-normal">{item.title}</h6>
                  <p className="text-sm md:text-base text-slate-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-transparent blur-[120px] -z-10 rounded-full"></div>
            <div className="grid grid-cols-2 gap-4 md:gap-8">
              <img src="https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] md:rounded-[3rem] border border-white/10 shadow-xl brightness-75 hover:brightness-100 transition-all" alt="Microphone" />
              <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] md:rounded-[3rem] border border-white/10 mt-8 md:mt-16 shadow-xl brightness-75 hover:brightness-100 transition-all" alt="Vocal Booth" />
              <img src="https://images.unsplash.com/photo-1514328262771-bd58a2c285b3?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] md:rounded-[3rem] border border-white/10 -mt-8 md:-mt-16 shadow-xl brightness-75 hover:brightness-100 transition-all" alt="Learning" />
              <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] md:rounded-[3rem] border border-white/10 shadow-xl brightness-75 hover:brightness-100 transition-all" alt="Mixing" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
