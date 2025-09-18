
import React from 'react';

interface SpinnerProps {
  displayName: string | null;
  isSpinning: boolean;
}

const Spinner: React.FC<SpinnerProps> = ({ displayName, isSpinning }) => {
  return (
    <div className="text-center p-4 w-full">
        <div 
          key={displayName} 
          className={`text-3xl md:text-4xl font-bold text-slate-200 animate-fade-in ${isSpinning ? 'animate-pulse' : ''}`}
        >
            {displayName}
        </div>
    </div>
  );
};

// Add keyframes for the fade-in animation to tailwind.config.js if you have one.
// Since we don't, this custom CSS can be injected or we can rely on opacity transitions.
// For this example, let's add a simple style tag in index.html, or just use opacity.
// A simple key prop change on the element will re-trigger animations if we set one up.
// Let's create a subtle text change effect using keyframes injected in a better way if possible,
// but for now, we'll use a simple approach.
// Appending style to head is an option, but for here, we will rely on key-based re-rendering.
const animationStyle = `
@keyframes fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}
`;

// A simple way to inject style for this component
if (typeof window !== 'undefined' && !document.getElementById('spinner-animation-style')) {
  const style = document.createElement('style');
  style.id = 'spinner-animation-style';
  style.innerHTML = animationStyle;
  document.head.appendChild(style);
}


export default Spinner;
