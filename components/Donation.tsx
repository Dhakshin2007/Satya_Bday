import React, { useState, useEffect } from 'react';
import { DONATION_TIERS } from '../constants';

const Donation: React.FC = () => {
  const [clickedIdx, setClickedIdx] = useState<number | null>(null);
  const [raised, setRaised] = useState<number>(12.50);

  // Load from local storage on mount
  useEffect(() => {
    const savedAmount = localStorage.getItem('satya_donation_amount');
    if (savedAmount) {
      setRaised(parseFloat(savedAmount));
    }
  }, []);

  const handleDonate = (idx: number, amountStr: string, msg: string) => {
    setClickedIdx(idx);

    // Parse amount (remove non-numeric chars except dot)
    const value = parseFloat(amountStr.replace(/[^0-9.]/g, ''));
    
    // Update State
    const newAmount = raised + value;
    setRaised(newAmount);
    
    // Save to Local Storage
    localStorage.setItem('satya_donation_amount', newAmount.toString());

    // Fake processing delay then alert
    setTimeout(() => {
        alert(`💸 TRANSACTION SIMULATED:\n\nServer Message: "${msg}"\n\n(Note: The amount has been added to your local fantasy cache.)`);
        setClickedIdx(null);
    }, 200);
  };

  // Goal calculation
  const GOAL = 1000000;
  const progressPercentage = Math.min((raised / GOAL) * 100, 100);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 my-10">
      <div className="bg-[#0f172a] border border-amber-500/20 rounded-xl p-8 md:p-12 relative overflow-hidden text-center shadow-[0_0_50px_rgba(245,158,11,0.05)]">
        
        {/* Background Coin Effect */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none text-9xl flex items-center justify-center font-black select-none text-amber-500">
            $ $ $
        </div>

        <div className="relative z-10">
            <h2 className="text-2xl md:text-4xl font-god font-bold text-slate-100 mb-2">
                SATYA'S <span className="text-amber-400">RETIREMENT</span> FUND
            </h2>
            <p className="text-slate-400 text-sm font-mono mb-8 max-w-lg mx-auto">
                He just graduated, but he's already tired. Help us raise ₹10,00,000 to support his napping addiction.
            </p>

            {/* Progress Bar */}
            <div className="w-full h-6 bg-slate-800 rounded-full mb-3 overflow-hidden border border-slate-700 relative">
                <div 
                    className="h-full bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all duration-1000 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                ></div>
                {/* Stripe pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] opacity-30"></div>
            </div>

            <div className="flex justify-between text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-10">
                <span className="text-amber-400 font-bold">Raised: ₹{raised.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span>Goal: ₹10,00,000</span>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DONATION_TIERS.map((tier, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleDonate(idx, tier.amount, tier.msg)}
                        className={`group relative overflow-hidden bg-slate-900 border border-slate-700 hover:border-amber-500 text-white p-6 rounded-lg transition-all hover:-translate-y-1 active:scale-95 ${clickedIdx === idx ? 'bg-amber-900/20 border-amber-500 ring-2 ring-amber-500/50' : ''}`}
                    >
                        <div className="text-amber-400 font-bold text-xl mb-1 font-god">{tier.amount}</div>
                        <div className="text-slate-400 text-xs font-mono uppercase group-hover:text-white transition-colors">{tier.label}</div>
                    </button>
                ))}
            </div>
            
            <p className="mt-6 text-[10px] text-slate-600 uppercase tracking-widest">
                *Donations are strictly fake. No actual money is processed. (Unfortunately)
            </p>
        </div>
      </div>
    </div>
  );
};

export default Donation;