
import React, { useState, useEffect } from 'react';

interface WinnerDisplayProps {
  winner: string | null;
}

const WinnerDisplay: React.FC<WinnerDisplayProps> = ({ winner }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (winner) {
      // Timeout ensures the animation plays on state change
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [winner]);

  if (!winner) {
    return null;
  }

  return (
    <div className={`text-center transition-all duration-500 ease-in-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
      <p className="text-lg text-slate-400">Congratulations to</p>
      <h2 className="text-4xl md:text-5xl font-extrabold mt-2 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500">
        {winner}!
      </h2>
    </div>
  );
};

export default WinnerDisplay;
