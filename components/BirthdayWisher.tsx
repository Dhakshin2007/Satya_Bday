import React, { useState } from 'react';
import { SATYA_WHATSAPP } from '../constants';

const BirthdayWisher: React.FC = () => {
  const [name, setName] = useState('');

  const sendWish = () => {
    if (!name.trim()) {
      alert("⚠️ ERROR: PLEASE IDENTIFY YOURSELF");
      return;
    }

    // The message logic
    const msg = `Happy Birthday Satya! 🎂 It's ${name}. Just saw your 'website'... bro, you are cooked 💀. Hope your year is as 'electric' as your degree (and hopefully less shocking). Party hard and send location for the treat! 🍻😈`;
    
    const url = `https://wa.me/${SATYA_WHATSAPP}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 text-center">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-god font-bold text-slate-200 uppercase">
           Redeem <span className="text-green-500">Yourself</span>
        </h2>
        <p className="text-slate-500 text-xs font-mono uppercase mt-2">
            Sending a wish is mandatory to avoid bad luck.
        </p>
      </div>

      <div className="bg-slate-900/80 border border-green-900/30 p-8 rounded-lg shadow-[0_0_40px_rgba(34,197,94,0.1)] relative overflow-hidden">
        
        <div className="relative z-10 flex flex-col gap-4">
            <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ENTER YOUR NAME..."
                className="bg-slate-950 border border-slate-700 text-white text-center py-4 px-6 rounded-sm w-full focus:border-green-500 focus:outline-none font-mono uppercase tracking-widest transition-all focus:shadow-[0_0_20px_rgba(34,197,94,0.2)]"
            />
            
            <button
                onClick={sendWish}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-sm uppercase tracking-widest transition-all hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center justify-center gap-3"
            >
                <span>💬</span> Send Naughty Wish
            </button>
        </div>

        {/* Decor */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 blur-[40px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-cyan-500/10 blur-[40px] rounded-full"></div>
      </div>
    </div>
  );
};

export default BirthdayWisher;