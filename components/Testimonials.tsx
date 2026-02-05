import React from 'react';
import { FAKE_REVIEWS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-12">
      <h2 className="text-2xl md:text-4xl font-god font-bold text-center mb-16 text-slate-200">
        PUBLIC <span className="text-amber-400">RECORDS</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FAKE_REVIEWS.map((review, idx) => (
          <div 
            key={idx}
            className="group relative bg-slate-900/30 border border-slate-800 p-8 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-1"
          >
            {/* Big Quote */}
            <div className="absolute -top-6 left-6 text-8xl text-slate-800/50 font-serif leading-none font-black">&rdquo;</div>
            
            <p className="text-base text-slate-300 mb-8 relative z-10 font-serif leading-7">
              {review.text}
            </p>
            
            <div className="flex items-center gap-4 border-t border-slate-800/50 pt-6 mt-auto">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-xs font-bold text-slate-400 font-mono">
                {review.name[0]}
              </div>
              <div>
                <p className="font-bold text-white text-sm font-god tracking-wide">{review.name}</p>
                <p className="text-[10px] text-cyan-500 uppercase tracking-wider font-mono">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;