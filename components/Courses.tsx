
import React from 'react';
import { motion } from 'framer-motion';
import { COURSES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-24 md:py-52 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16 md:mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-8xl font-display font-bold tracking-tight mb-8 md:mb-10 text-white"
          >
            Curated <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500">Mastery Tracks</span>
          </motion.h2>
          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
            Designed by industry legends to take you from a curious beginner to a professional powerhouse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -15, borderColor: 'rgba(59, 130, 246, 0.3)' }}
              className="group relative rounded-[3rem] overflow-hidden bg-white/5 border border-white/5 transition-all duration-500 shadow-sm hover:shadow-[0_20px_60px_-15px_rgba(37,99,235,0.2)]"
            >
              <div className="p-10 md:p-12">
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-8 md:mb-10 shadow-lg transform group-hover:rotate-6 transition-transform duration-500`}>
                  <div className="text-white transform scale-110 md:scale-125">{course.icon}</div>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white group-hover:text-blue-400 transition-colors">{course.title}</h3>
                
                <div className="flex items-center space-x-4 mb-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20">{course.level}</span>
                  <span className="text-sm font-bold text-slate-500">{course.duration}</span>
                </div>
                
                <p className="text-slate-400 text-base md:text-lg mb-10 md:mb-12 leading-relaxed font-light">
                  {course.description}
                </p>
                
                <button className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-white group-hover:text-blue-400 transition-colors">
                  <span>Explore Syllabus</span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
