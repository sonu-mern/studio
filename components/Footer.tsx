
import React from 'react';
import { Mail, MapPin, Phone, Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="pt-24 pb-12 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <span className="text-black font-display font-black text-lg">S</span>
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-white uppercase">SOULFULL</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Elite sanctuary for premium music education and professional sound capture. Since 2018.
            </p>
            <div className="flex space-x-5">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-blue-400/10 hover:border-blue-400/20 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Navigation</h4>
            <ul className="space-y-4 text-xs font-black uppercase tracking-widest text-slate-400">
              {['Academy', 'Recording', 'Mentors', 'Pricing', 'Studio Booths'].map(link => (
                <li key={link}><a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-blue-400 transition-colors flex items-center space-x-2"><span>{link}</span></a></li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Global Hub</h4>
            <ul className="space-y-6 text-sm text-slate-500 font-light">
              <li className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>122 Creative Lane, Music District, <br/>Neo City, 110022</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>+91 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>hello@soulfull.music</span>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Vibe Check</h4>
            <div className="aspect-video rounded-[2rem] bg-white/5 border border-white/5 overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=400" alt="Map View" className="w-full h-full object-cover opacity-20 grayscale transition-all group-hover:opacity-60 group-hover:grayscale-0" />
              <a href="#" className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-white/10 backdrop-blur-xl p-4 rounded-full border border-white/20 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <ArrowUpRight className="w-6 h-6 text-white" />
                 </div>
              </a>
            </div>
            <a href="https://wa.me/1234567890" target="_blank" className="block w-full py-5 bg-[#25D366] text-white rounded-2xl font-black text-center hover:opacity-90 transition-opacity shadow-lg shadow-green-500/20 text-[10px] uppercase tracking-widest">
              Direct Artist Support
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-600 uppercase tracking-widest font-black">
          <p>© 2025 Soulfull Music Studio & Academy. Elevating Human Frequency.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Artist Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
