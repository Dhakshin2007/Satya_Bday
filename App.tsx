import React, { useRef, useState } from 'react';
import Hero from './components/Hero';
import BirthdayBird from './components/BirthdayBird';
import RoastGenerator from './components/RoastGenerator';
import StatsGrid from './components/StatsGrid';
import SystemAlert from './components/SystemAlert';
import Testimonials from './components/Testimonials';
import CareerPredictor from './components/CareerPredictor';
import MatrimonyProfile from './components/MatrimonyProfile';
import BirthdayWisher from './components/BirthdayWisher';
import Gallery from './components/Gallery';
import Donation from './components/Donation';
import CookieConsent from './components/CookieConsent';

const App: React.FC = () => {
  const gameSectionRef = useRef<HTMLDivElement>(null);
  const roastSectionRef = useRef<HTMLDivElement>(null);
  const [showCookiePolicy, setShowCookiePolicy] = useState(false);

  const scrollToGame = () => {
    gameSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToRoast = () => {
    roastSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-950 text-slate-200 min-h-screen overflow-x-hidden selection:bg-cyan-500 selection:text-white pb-20 font-sans">
      
      {/* Hero Section */}
      <Hero onPlayClick={scrollToGame} onExposeClick={scrollToRoast} />

      {/* Game Section */}
      <div ref={gameSectionRef} className="bg-[#020617] py-24 flex flex-col items-center justify-center min-h-[80vh] border-y border-slate-900 relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05),transparent_70%)]"></div>
         <div className="relative z-10 w-full">
            <BirthdayBird />
         </div>
      </div>

      {/* Stats Section */}
      <div className="py-24 bg-slate-950 relative">
        <StatsGrid />
      </div>

      {/* Gallery of Shame (New) */}
      <div className="py-20 bg-[#030712] border-y border-slate-900/50">
        <Gallery />
      </div>

      {/* Career Predictor */}
      <div className="py-20 bg-slate-950 border-b border-emerald-900/20">
        <CareerPredictor />
      </div>

      {/* Matrimony Profile */}
      <div className="py-20 bg-[#020617] border-b border-pink-900/20">
        <MatrimonyProfile />
      </div>

      {/* Donation (New) */}
      <div className="py-16 bg-slate-950">
        <Donation />
      </div>

      {/* Testimonials Section */}
      <div className="py-20 bg-[#030712] border-y border-slate-900">
        <Testimonials />
      </div>

      {/* Roast Section */}
      <div ref={roastSectionRef} className="py-32 bg-slate-950 flex items-center justify-center relative">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
        <RoastGenerator />
      </div>

      {/* WhatsApp Wisher */}
      <div className="py-20 bg-[#020617] border-t border-green-900/20">
        <BirthdayWisher />
      </div>

      {/* Footer */}
      <footer className="text-center py-12 text-slate-600 text-[10px] uppercase tracking-widest border-t border-slate-900 bg-[#020617] flex flex-col items-center gap-2">
        <p>&copy; 2021-2025 Batch Productions.</p>
        <p className="opacity-50">High Voltage // Low Resistance</p>
        <button 
          onClick={() => setShowCookiePolicy(true)}
          className="mt-4 hover:text-cyan-500 transition-colors underline decoration-slate-800 underline-offset-4 cursor-pointer"
        >
          Cookie Policy
        </button>
      </footer>

      {/* Global Alerts */}
      <SystemAlert />
      
      {/* Cookie Consent Banner */}
      <CookieConsent 
        manualShow={showCookiePolicy} 
        onClose={() => setShowCookiePolicy(false)} 
      />
    </div>
  );
};

export default App;