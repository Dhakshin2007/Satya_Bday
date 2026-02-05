import React, { useState } from 'react';
import { CAREER_FUTURES } from '../constants';

const CareerPredictor: React.FC = () => {
  const [prediction, setPrediction] = useState("AWAITING INPUT...");
  const [isScanning, setIsScanning] = useState(false);

  const scanCareer = () => {
    if (isScanning) return;
    setIsScanning(true);
    setPrediction("SCANNING TIMELINES...");
    
    let steps = 0;
    const interval = setInterval(() => {
      // Flash random tech words
      const techWords = ["CALCULATING...", "BYPASSING MAINFRAME...", "SEARCHING GITHUB...", "ANALYZING RIZZ..."];
      setPrediction(techWords[steps % techWords.length]);
      steps++;
      
      if (steps > 6) {
        clearInterval(interval);
        // Pick a random roast career
        const result = CAREER_FUTURES[Math.floor(Math.random() * CAREER_FUTURES.length)];
        setPrediction(result);
        setIsScanning(false);
      }
    }, 300);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 text-center">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-god font-bold text-slate-200">
           AI CAREER <span className="text-emerald-400">PREDICTION</span>
        </h2>
        <p className="text-slate-500 text-xs font-mono uppercase mt-2">Powered by Advanced Delusion Models</p>
      </div>

      <div className="relative bg-black border-2 border-emerald-500/30 p-8 rounded-lg overflow-hidden max-w-xl mx-auto">
        {/* Scan line animation */}
        {isScanning && (
            <div className="absolute top-0 left-0 w-full h-full bg-emerald-500/10 animate-pulse z-0"></div>
        )}
        
        <div className="relative z-10">
            <div className="text-emerald-500 font-mono text-4xl md:text-5xl font-bold break-words min-h-[120px] flex items-center justify-center leading-tight">
                {prediction}
            </div>
        </div>

        {/* Decorative bits */}
        <div className="absolute top-2 left-2 text-[10px] text-emerald-800 font-mono">v.2.0.4</div>
        <div className="absolute bottom-2 right-2 flex gap-1">
            <div className={`w-2 h-2 rounded-full ${isScanning ? 'bg-red-500 animate-ping' : 'bg-slate-800'}`}></div>
            <div className="w-2 h-2 rounded-full bg-emerald-900"></div>
        </div>
      </div>

      <button
        onClick={scanCareer}
        disabled={isScanning}
        className="mt-8 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-bold py-4 px-10 rounded-sm uppercase tracking-widest transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
      >
        {isScanning ? "PROCESSING..." : "SCAN MY FUTURE"}
      </button>
    </div>
  );
};

export default CareerPredictor;