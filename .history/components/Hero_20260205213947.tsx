import React, { useState, useRef } from 'react';
import { BIRTHDAY_NAME, SUBTITLE_TEXT, HERO_IMAGE_URL, HERO_BG_IMAGE_URL, FALLBACK_IMAGE_URL } from '../constants';

interface HeroProps {
  onPlayClick: () => void;
  onExposeClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPlayClick, onExposeClick }) => {
  const [closeAttempts, setCloseAttempts] = useState(0);
  const [dateBtnPos, setDateBtnPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);

  // Runaway button logic
  const handleDateHover = () => {
    setHasMoved(true);
    // Fix: Restrict movement to keep it visible
    // X: -100 to 100 (Prevent going off-screen horizontally)
    // Y: -50 to -200 (Always move UPWARDS so it doesn't get lost in the footer)
    const x = (Math.random() - 0.5) * 200; 
    const y = (Math.random() * -150) - 50; 
    setDateBtnPos({ x, y });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 pt-10 pb-10">
      
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-[-20]">
        <img 
            src={HERO_BG_IMAGE_URL} 
            alt="background" 
            className="w-full h-full object-cover opacity-20 blur-[2px] scale-105"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950"></div>
      </div>

      {/* Circuit Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl mx-auto">
        
        {/* Floating Aura Container */}
        <div className="relative mb-14 group">
            {/* The God Halo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-500 to-amber-500 blur-[50px] opacity-30 group-hover:opacity-50 transition-opacity duration-1000 animate-spark"></div>
            
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-[2px] bg-gradient-to-b from-amber-200 via-amber-500 to-transparent animate-float">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 relative">
                     <img 
                        src={HERO_IMAGE_URL} 
                        alt="Satya"
                        onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE_URL; }}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000 grayscale hover:grayscale-0"
                     />
                </div>
                
                {/* IIT Badge */}
                <div className="absolute -right-2 top-8 bg-slate-900/90 backdrop-blur border border-amber-500/50 text-amber-400 text-[10px] font-bold px-3 py-1 rounded-sm tracking-widest uppercase shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                    IIT Ropar
                </div>
            </div>
        </div>

        {/* Text Typography */}
        <div className="text-center mb-12 space-y-6">
            <h2 className="text-cyan-400 text-xs md:text-sm font-bold tracking-[0.6em] uppercase animate-pulse">
                SYSTEM OVERLOAD DETECTED
            </h2>
            <h1 className="font-god text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 drop-shadow-2xl">
                {BIRTHDAY_NAME}
            </h1>
            <div className="inline-flex items-center gap-2 border-y border-slate-800 py-2 px-8">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="font-mono text-xs md:text-sm text-slate-400 tracking-widest uppercase">
                    {SUBTITLE_TEXT}
                </p>
            </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-5 w-full max-w-lg mx-auto relative">
            <button 
                onClick={onPlayClick}
                className="flex-1 group relative bg-slate-100 text-slate-950 font-bold py-4 px-6 rounded-sm transition-all hover:bg-cyan-400 overflow-hidden"
            >
                <div className="absolute w-1 h-full bg-slate-950 left-0 top-0"></div>
                <span className="relative z-10 flex items-center justify-center gap-3 font-mono text-sm tracking-wider uppercase group-hover:text-slate-900 transition-colors">
                    <span>⚡</span> Initialize Game
                </span>
            </button>

            <button 
                onClick={onExposeClick}
                className="flex-1 border border-slate-700 hover:border-red-500 bg-transparent text-slate-400 hover:text-red-500 font-bold py-4 px-6 rounded-sm transition-all hover:bg-red-500/10"
            >
                <span className="font-mono text-sm tracking-wider uppercase flex items-center justify-center gap-2">
                    💀 Expose Data
                </span>
            </button>
        </div>

        {/* THE RUNAWAY BUTTON */}
        <div className="relative mt-8 h-12 w-full flex justify-center">
            <button
                onMouseEnter={handleDateHover}
                onTouchStart={handleDateHover} // Ensure it runs away on mobile taps too
                onClick={() => alert("ERROR: STANDARDS TOO HIGH")}
                style={{ 
                    transform: hasMoved ? `translate(${dateBtnPos.x}px, ${dateBtnPos.y}px)` : 'none',
                    transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)' // Bouncy transition
                }}
                className="bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold py-2 px-6 rounded-full shadow-lg hover:shadow-rose-500/50 uppercase tracking-widest flex items-center gap-2 z-50"
            >
                <span>❤️</span> Apply to Date
            </button>
        </div>

        <button 
            onClick={() => setCloseAttempts(p => p + 1)}
            className="mt-4 text-[10px] text-slate-700 hover:text-red-500 transition-colors font-mono uppercase tracking-widest"
        >
            {closeAttempts === 0 ? "Disconnect Session" : "⚠️ ERROR: AURA LOCK ACTIVE"}
        </button>

      </div>
    </div>
  );
};

export default Hero;