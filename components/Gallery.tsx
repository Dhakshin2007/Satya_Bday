import React from 'react';
import { GALLERY_ITEMS, HERO_IMAGE_URL, FALLBACK_IMAGE_URL } from '../constants';

const Gallery: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-god font-bold text-white mb-4">
            EVIDENCE <span className="text-rose-500">LOCKER</span>
        </h2>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.2em]">
            Subject: Satya Prakash | Case #2025
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
        {GALLERY_ITEMS.map((item, idx) => (
            <div key={idx} className="group relative bg-slate-900 border border-slate-800 rounded-sm overflow-hidden hover:border-cyan-500 transition-all duration-300 shadow-xl">
                {/* The Image Container */}
                <div className="aspect-square w-full overflow-hidden bg-black relative">
                    <img 
                        src={HERO_IMAGE_URL}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        style={{ filter: item.filter }}
                        onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE_URL; }}
                    />
                    {/* Overlay scanlines */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-10 opacity-30"></div>
                </div>

                {/* Caption Area */}
                <div className="p-4 border-t border-slate-800 bg-slate-950 relative z-20">
                    <h3 className="text-cyan-400 font-bold font-mono text-xs uppercase tracking-widest mb-1">
                        {item.title}
                    </h3>
                    <p className="text-slate-400 text-[10px] uppercase font-bold">
                        "{item.caption}"
                    </p>
                </div>

                {/* Hover Badge */}
                <div className="absolute top-2 right-2 bg-red-600 text-white text-[8px] font-bold px-2 py-1 uppercase opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    Verified Cringe
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;