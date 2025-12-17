
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, CreditCard, ChevronRight, ChevronLeft, Mic, Home } from 'lucide-react';

type BookingType = 'academy' | 'studio';

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState<BookingType | null>(null);
  const [formData, setFormData] = useState({
    selection: '',
    date: '',
    time: '',
    name: '',
    email: ''
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const academyOptions = ['Vocals Trial', 'Guitar Basics', 'Piano Mastery', 'Drum Workshop'];
  const studioOptions = ['Suite A: Infinity', 'Vocal Booth B', 'Mixing Suite C', 'Podcast Studio D'];

  return (
    <section id="booking" className="py-24 md:py-40 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-white">Book Your <span className="text-blue-500">Session</span></h2>
          <p className="text-xl text-slate-500 leading-relaxed font-light">Seamless reservation in the cloud. Pick your time, find your sound.</p>
        </div>

        <div className="bg-white/5 p-8 md:p-16 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-12 md:mb-16 relative z-10">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-black transition-all ${step >= i ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/40' : 'bg-white/10 text-slate-500'}`}>
                  {i}
                </div>
              </div>
            ))}
            <div className="absolute top-5 md:top-6 left-0 w-full h-px bg-white/5 -z-10"></div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="min-h-[350px]"
            >
              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <button 
                    onClick={() => { setBookingType('academy'); nextStep(); }}
                    className={`p-8 md:p-10 rounded-[2rem] border transition-all flex flex-col items-center text-center group ${bookingType === 'academy' ? 'border-blue-600 bg-blue-600/10' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Mic className="text-blue-400 w-8 h-8 md:w-10 md:h-10" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">Music Academy</h3>
                    <p className="text-sm text-slate-500">Trial classes & full courses.</p>
                  </button>
                  <button 
                    onClick={() => { setBookingType('studio'); nextStep(); }}
                    className={`p-8 md:p-10 rounded-[2rem] border transition-all flex flex-col items-center text-center group ${bookingType === 'studio' ? 'border-purple-600 bg-purple-600/10' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Home className="text-purple-400 w-8 h-8 md:w-10 md:h-10" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">Recording Studio</h3>
                    <p className="text-sm text-slate-500">Studio rooms & gear rental.</p>
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <h3 className="text-2xl font-bold mb-6 text-white">Select your {bookingType === 'academy' ? 'class' : 'room'}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    {(bookingType === 'academy' ? academyOptions : studioOptions).map(opt => (
                      <button
                        key={opt}
                        onClick={() => { setFormData({...formData, selection: opt}); nextStep(); }}
                        className={`p-6 rounded-2xl border text-left transition-all ${formData.selection === opt ? 'border-blue-600 bg-blue-600/20' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
                      >
                        <span className="font-bold text-lg text-white">{opt}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8 md:space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Pick Date</label>
                      <input 
                        type="date" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-blue-600 transition-colors"
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Select Slot</label>
                      <select 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-blue-600 transition-colors appearance-none"
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      >
                        <option value="">Choose time...</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="19:00">07:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <button onClick={nextStep} className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl flex items-center justify-center space-x-3 text-xs uppercase tracking-widest shadow-xl shadow-blue-600/20 active:scale-95 transition-all">
                    <span>Continue to Confirmation</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-8 md:space-y-10">
                  <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 space-y-6">
                    <h4 className="font-bold text-xl text-white">Summary</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                      <div>
                        <span className="text-slate-500 block mb-1 uppercase tracking-widest font-black text-[10px]">Service</span>
                        <p className="font-bold text-white text-lg">{formData.selection}</p>
                      </div>
                      <div>
                        <span className="text-slate-500 block mb-1 uppercase tracking-widest font-black text-[10px]">Time Slot</span>
                        <p className="font-bold text-white text-lg">{formData.date} @ {formData.time}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <input 
                      type="text" 
                      placeholder="Name" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-blue-600 transition-colors"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-blue-600 transition-colors"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <button className="w-full py-6 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-3 shadow-2xl active:scale-95 transition-all">
                    <CreditCard className="w-5 h-5" />
                    <span>Pay & Finalize</span>
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {step > 1 && (
            <button 
              onClick={prevStep}
              className="absolute top-8 md:top-10 left-8 md:left-10 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors z-20"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Booking;
