import React from 'react';
import { STATS } from '../constants';

const StatsGrid: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="h-[1px] bg-slate-800 w-12"></div>
        <h2 className="text-xs font-mono text-slate-500 uppercase tracking-[0.3em]">
            Biometric Scan
        </h2>
        <div className="h-[1px] bg-slate-800 w-12"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {STATS.map((stat, idx) => (
          <div 
            key={idx} 
            className="group relative bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 rounded-sm flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-900/60"
          >
            {/* Tech Corner Markers */}
            <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-slate-700 group-hover:border-cyan-500 transition-colors"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-slate-700 group-hover:border-cyan-500 transition-colors"></div>
            
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2 group-hover:text-slate-300 transition-colors">
              {stat.label}
            </span>
            <span className={`text-xl md:text-2xl font-god font-bold ${stat.color} break-words w-full`}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsGrid;