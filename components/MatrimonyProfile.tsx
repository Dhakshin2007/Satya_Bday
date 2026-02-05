import React, { useState } from 'react';
import { MATRIMONY_DATA, HERO_IMAGE_URL, FALLBACK_IMAGE_URL } from '../constants';

const MatrimonyProfile: React.FC = () => {
  const [hearts, setHearts] = useState(69);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-10">
      <div className="flex items-center justify-center gap-4 mb-10">
        <span className="text-3xl">💍</span>
        <h2 className="text-2xl md:text-4xl font-god font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
          MATRIMONY <span className="text-white">ALERT</span>
        </h2>
        <span className="text-3xl">💍</span>
      </div>

      <div className="bg-slate-900 border-2 border-pink-500/30 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(236,72,153,0.2)] flex flex-col md:flex-row relative">
        
        {/* "SALE" Tag */}
        <div className="absolute top-6 -right-8 bg-red-600 text-white font-bold py-1 px-10 rotate-45 z-20 shadow-lg text-sm border border-white/20">
            CLEARANCE SALE
        </div>

        {/* Left Side: Photo */}
        <div className="w-full md:w-2/5 relative bg-slate-950 min-h-[300px] md:min-h-full group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
            <img 
                src={HERO_IMAGE_URL} 
                alt="Groom"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE_URL; }}
            />
            <div className="absolute bottom-4 left-4 z-20">
                <div className="bg-pink-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest inline-block mb-1">
                    Verified Bachelor
                </div>
                <h3 className="text-2xl font-god font-bold text-white">Satya Prakash</h3>
                <p className="text-pink-300 text-xs font-mono">IIT Ropar '25 (Limited Edition)</p>
            </div>
        </div>

        {/* Right Side: Details */}
        <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col justify-between relative bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-100">
            
            <div>
                <h3 className="text-xl font-bold text-pink-500 font-mono mb-2 uppercase tracking-wide border-b border-pink-500/20 pb-2">
                    {MATRIMONY_DATA.subtitle}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                    "{MATRIMONY_DATA.bio}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {MATRIMONY_DATA.attributes.map((attr, idx) => (
                        <div key={idx} className="bg-slate-950/50 p-3 rounded border border-slate-800 flex flex-col">
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest">{attr.label}</span>
                            <span className="text-slate-200 font-bold text-sm">{attr.value}</span>
                        </div>
                    ))}
                </div>

                <div className="bg-red-900/20 border border-red-500/30 p-4 rounded mb-6">
                    <h4 className="text-red-400 font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                        <span>🚩</span> Demands / Requirements
                    </h4>
                    <ul className="text-slate-400 text-sm space-y-1 list-disc list-inside">
                        {MATRIMONY_DATA.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="flex gap-4 mt-4">
                <button 
                    className="flex-1 bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 px-4 rounded-sm transition-all hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                    onClick={() => {
                        setHearts(h => h + 1);
                        alert("ERROR: He is out of your league (and probably asleep).");
                    }}
                >
                    <span>❤️</span> Interested ({hearts})
                </button>
                <button 
                    className="flex-1 border border-slate-700 hover:bg-slate-800 text-slate-400 font-bold py-3 px-4 rounded-sm transition-all uppercase tracking-widest text-xs"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {isHovered ? "RUN AWAY" : "Report Profile"}
                </button>
            </div>

        </div>
      </div>
      
      <p className="text-center text-slate-600 text-[10px] mt-4 uppercase tracking-[0.2em]">
        *Dowry strictly prohibited (unless it's a PS5)
      </p>
    </div>
  );
};

export default MatrimonyProfile;