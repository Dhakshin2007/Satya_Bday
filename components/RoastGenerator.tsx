import React, { useState } from 'react';
import { ROASTS } from '../constants';
import { playRoastSound } from '../utils/audio';

const RoastGenerator: React.FC = () => {
  const [currentRoast, setCurrentRoast] = useState(ROASTS[0]);
  const [isShaking, setIsShaking] = useState(false);

  const generateRoast = () => {
    playRoastSound();
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);

    let nextIndex = Math.floor(Math.random() * ROASTS.length);
    while (ROASTS[nextIndex].id === currentRoast.id) {
        nextIndex = Math.floor(Math.random() * ROASTS.length);
    }
    setCurrentRoast(ROASTS[nextIndex]);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 text-center">
      <div className="mb-10">
        <h2 className="text-3xl md:text-5xl font-god font-bold text-white mb-3">
            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">VERDICT</span>
        </h2>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Authorized Personnel Only</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-10 md:p-16 min-h-[220px] flex items-center justify-center relative overflow-hidden group shadow-2xl">
        {/* Animated Scan Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500/50 animate-[scan_2s_linear_infinite] opacity-20"></div>
        
        <p className={`text-lg md:text-2xl font-light leading-relaxed text-slate-200 transition-all duration-100 font-serif italic ${isShaking ? 'blur-[1px] translate-x-[1px]' : ''}`}>
          "{currentRoast.text}"
        </p>
        
        {/* Industrial Screws */}
        <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-slate-800"></div>
        <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-slate-800"></div>
        <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-slate-800"></div>
        <div className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-slate-800"></div>
      </div>

      <button
        onClick={generateRoast}
        className={`mt-10 bg-white text-slate-950 text-sm font-bold py-5 px-12 tracking-widest uppercase hover:bg-rose-500 hover:text-white transition-all transform active:scale-95 shadow-xl ${isShaking ? 'animate-shake-hard' : ''}`}
      >
        Initiate Roast
      </button>
    </div>
  );
};

export default RoastGenerator;