import React, { useState, useMemo, useCallback } from 'react';
import Controls from './components/Controls';
import Spinner from './components/Spinner';
import WinnerDisplay from './components/WinnerDisplay';

// Declare confetti to TypeScript since it's loaded from a script tag
declare var confetti: any;

const triggerConfetti = () => {
  if (typeof confetti !== 'function') {
    return;
  }
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
};

const App: React.FC = () => {
  const [participantsInput, setParticipantsInput] = useState('Alice\nBob\nCharlie\nDavid\nEve\nFrank\nGrace\nHeidi');
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [spinningName, setSpinningName] = useState<string | null>(null);

  const names = useMemo(() => 
    participantsInput
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0), 
    [participantsInput]
  );

  const handleSpin = useCallback(() => {
    if (names.length < 2 || isSpinning) return;

    setIsSpinning(true);
    setWinner(null);
    const spinDuration = 4000;
    const intervalDuration = 75;

    // FIX: Use ReturnType<typeof setInterval> for the type of spinInterval
    // to ensure it works correctly in browser environments.
    let spinInterval: ReturnType<typeof setInterval> | null = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * names.length);
      setSpinningName(names[randomIndex]);
    }, intervalDuration);

    setTimeout(() => {
      if(spinInterval) clearInterval(spinInterval);
      spinInterval = null;
      const winnerIndex = Math.floor(Math.random() * names.length);
      const finalWinner = names[winnerIndex];
      setWinner(finalWinner);
      triggerConfetti();
      setSpinningName(null);
      setIsSpinning(false);
    }, spinDuration);
  }, [names, isSpinning]);

  const handleReset = useCallback(() => {
    setWinner(null);
    setIsSpinning(false);
    setSpinningName(null);
  }, []);

  const displayName = isSpinning ? spinningName : "Ready to Spin?";

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
            Raffle Spinner
          </h1>
          <p className="text-slate-400 mt-2">Enter names and pick a winner!</p>
        </header>

        <main className="bg-slate-800 rounded-2xl shadow-2xl shadow-purple-500/10 p-6 md:p-8">
          <div className="h-48 bg-slate-900/50 rounded-lg flex items-center justify-center mb-6 ring-1 ring-slate-700 inset-shadow">
            {winner ? (
              <WinnerDisplay winner={winner} />
            ) : (
              <Spinner displayName={displayName} isSpinning={isSpinning} />
            )}
          </div>

          <Controls
            participantsInput={participantsInput}
            onParticipantsChange={setParticipantsInput}
            onSpin={handleSpin}
            onReset={handleReset}
            isSpinning={isSpinning}
            canSpin={names.length >= 2}
            hasWinner={!!winner}
          />
        </main>
        
        <footer className="text-center mt-8">
            <p className="text-sm text-slate-500">Built with React, Tailwind, and ❤️</p>
        </footer>
      </div>
    </div>
  );
};

export default App;