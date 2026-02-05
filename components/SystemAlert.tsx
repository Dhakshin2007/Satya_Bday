import React, { useState, useEffect } from 'react';
import { SYSTEM_ALERTS } from '../constants';

const SystemAlert: React.FC = () => {
  const [alert, setAlert] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Randomly show an alert every 8-15 seconds
    const loop = () => {
      const delay = Math.random() * 7000 + 8000;
      setTimeout(() => {
        const text = SYSTEM_ALERTS[Math.floor(Math.random() * SYSTEM_ALERTS.length)];
        setAlert(text);
        setVisible(true);
        
        // Hide after 4 seconds
        setTimeout(() => {
            setVisible(false);
            loop();
        }, 4000);
      }, delay);
    };

    loop();
  }, []);

  if (!visible || !alert) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-[slideIn_0.5s_ease-out]">
      <div className="bg-black/90 border border-purple-500 text-white px-6 py-4 rounded-lg shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center gap-3 max-w-xs md:max-w-md">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0"></div>
        <span className="font-mono text-sm md:text-base">{alert}</span>
      </div>
    </div>
  );
};

export default SystemAlert;