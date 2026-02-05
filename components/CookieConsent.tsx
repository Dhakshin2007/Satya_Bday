import React, { useState, useEffect } from 'react';

interface CookieConsentProps {
  manualShow?: boolean;
  onClose?: () => void;
}

const CookieConsent: React.FC<CookieConsentProps> = ({ manualShow, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check local storage for consent on mount
    const consent = localStorage.getItem('satya_cookie_consent');
    if (!consent && !manualShow) {
      // Delay appearance slightly for dramatic effect
      setTimeout(() => setIsVisible(true), 1500);
    }
  }, []);

  useEffect(() => {
    if (manualShow) {
      setIsVisible(true);
    }
  }, [manualShow]);

  const handleAccept = () => {
    localStorage.setItem('satya_cookie_consent', 'true');
    setIsVisible(false);
    if (onClose) onClose();
  };

  const handleReject = () => {
    alert("❌ ERROR: REJECTION FAILED\n\nSatya's ego requires you to accept cookies. Please try again.");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 p-4 md:p-6 animate-[slideUp_0.5s_ease-out]">
        <div className="max-w-5xl mx-auto bg-slate-950/95 backdrop-blur-xl border border-cyan-500/30 rounded-lg shadow-[0_0_50px_rgba(6,182,212,0.15)] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            
            {/* Animated Glow Background */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-[50px] pointer-events-none"></div>
            
            <div className="flex items-start gap-5 relative z-10">
                 <div className="text-4xl animate-bounce">🍪</div>
                 <div>
                     <h3 className="text-white font-god font-bold text-xl mb-2 flex items-center gap-2">
                        CYBER COOKIES <span className="text-cyan-400">DETECTED</span>
                     </h3>
                     <p className="text-slate-400 text-xs font-mono leading-relaxed max-w-2xl">
                        We use cookies to remember your Flappy Bird high score, your fake donations, and your questionable life choices. 
                        We do not sell your data because nobody wants to buy it.
                        <br/><br/>
                        <span className="text-slate-500 uppercase tracking-widest text-[10px]">
                            By clicking "Accept", you agree that Satya is the best senior.
                        </span>
                     </p>
                 </div>
            </div>

            <div className="flex gap-4 shrink-0 relative z-10 w-full md:w-auto">
                <button 
                    onClick={handleAccept}
                    className="flex-1 md:flex-none bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-sm text-xs uppercase tracking-widest transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                >
                    {manualShow ? "Close Policy" : "Accept Fate"}
                </button>
                <button 
                    onClick={handleReject}
                    className="flex-1 md:flex-none border border-slate-700 text-slate-500 hover:text-red-500 hover:border-red-500 font-bold py-3 px-8 rounded-sm text-xs uppercase tracking-widest transition-all bg-transparent hover:bg-red-500/5"
                >
                    Reject
                </button>
            </div>
        </div>
    </div>
  );
};

export default CookieConsent;