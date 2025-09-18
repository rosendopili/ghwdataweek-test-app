
import React from 'react';
import ShuffleIcon from './icons/ShuffleIcon';
import ResetIcon from './icons/ResetIcon';

interface ControlsProps {
  participantsInput: string;
  onParticipantsChange: (value: string) => void;
  onSpin: () => void;
  onReset: () => void;
  isSpinning: boolean;
  canSpin: boolean;
  hasWinner: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  participantsInput,
  onParticipantsChange,
  onSpin,
  onReset,
  isSpinning,
  canSpin,
  hasWinner,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="participants" className="block text-sm font-medium text-slate-300 mb-2">
          Participants (one per line)
        </label>
        <textarea
          id="participants"
          rows={5}
          className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-slate-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 resize-none disabled:opacity-50"
          value={participantsInput}
          onChange={(e) => onParticipantsChange(e.target.value)}
          placeholder="Enter names here..."
          disabled={isSpinning || hasWinner}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        {!hasWinner ? (
          <button
            onClick={onSpin}
            disabled={!canSpin || isSpinning}
            className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 transform hover:scale-105"
          >
            <ShuffleIcon />
            {isSpinning ? 'Spinning...' : 'Spin the Wheel'}
          </button>
        ) : (
          <button
            onClick={onReset}
            className="w-full flex items-center justify-center gap-2 bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-cyan-700 transition-all duration-300 transform hover:scale-105"
          >
            <ResetIcon />
            Start New Raffle
          </button>
        )}
      </div>
    </div>
  );
};

export default Controls;
