
import React, { useState, useEffect, useCallback } from 'react';
import { GCDThreeSetsConfig } from '../types';
import Button from './Button';

interface GCDThreeSetsWidgetProps extends GCDThreeSetsConfig {
  onCompletion: (isComplete: boolean) => void;
}

const GCDThreeSetsWidget: React.FC<GCDThreeSetsWidgetProps> = ({
  num1,
  num2,
  num3,
  emoji1,
  emoji2,
  emoji3,
  correctGCD,
  onCompletion,
}) => {
  const maxPossibleBoxSize = Math.max(num1, num2, num3);
  const [selectedBoxSize, setSelectedBoxSize] = useState(1);
  const [divisors1, setDivisors1] = useState<number[]>([]);
  const [divisors2, setDivisors2] = useState<number[]>([]);
  const [divisors3, setDivisors3] = useState<number[]>([]);
  const [commonDivisors, setCommonDivisors] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [message, setMessage] = useState<string>('');

  const getDivisors = useCallback((num: number): number[] => {
    const divs = [];
    for (let i = 1; i <= num; i++) {
      if (num % i === 0) {
        divs.push(i);
      }
    }
    return divs;
  }, []);

  useEffect(() => {
    setDivisors1(getDivisors(num1));
    setDivisors2(getDivisors(num2));
    setDivisors3(getDivisors(num3));
  }, [num1, num2, num3, getDivisors]);

  useEffect(() => {
    const common = divisors1.filter(d => divisors2.includes(d) && divisors3.includes(d));
    setCommonDivisors(common);

    if (selectedBoxSize === correctGCD) {
      setFeedback('correct');
      setMessage(`You found the GCD! ${correctGCD} divides all three numbers evenly.`);
      onCompletion(true);
    } else if (common.includes(selectedBoxSize)) {
      setFeedback('none');
      setMessage(`Nice! ${selectedBoxSize} is a common divisor. Can you find the GREATEST one?`);
      onCompletion(false);
    } else {
      setFeedback('none'); // Clear feedback if not directly related to selection correctness
      setMessage('Adjust the box size to see common divisors highlighted.');
      onCompletion(false);
    }
  }, [selectedBoxSize, divisors1, divisors2, divisors3, commonDivisors, correctGCD, onCompletion]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedBoxSize(parseInt(e.target.value));
  };

  const renderObjects = (count: number, emoji: string, colorClass: string) => {
    if (count % selectedBoxSize === 0) {
      const numGroups = count / selectedBoxSize;
      const groups = Array.from({ length: numGroups }).map((_, groupIdx) => (
        <div key={groupIdx} className={`p-1 m-0.5 rounded-md border-2 border-dashed ${
          selectedBoxSize === correctGCD ? 'border-brand-primary' : 'border-gray-400'
        } flex flex-wrap justify-center items-center`}>
          {Array.from({ length: selectedBoxSize }).map((__, i) => (
            <span key={i} className={`text-xl ${colorClass}`}>
              {emoji}
            </span>
          ))}
        </div>
      ));
      return <div className="flex flex-wrap justify-center items-start gap-1">{groups}</div>;
    } else {
      const leftover = count % selectedBoxSize;
      const numFullGroups = Math.floor(count / selectedBoxSize);
      const fullGroups = Array.from({ length: numFullGroups }).map((_, groupIdx) => (
        <div key={groupIdx} className="p-1 m-0.5 rounded-md border-2 border-dashed border-gray-400 flex flex-wrap justify-center items-center">
          {Array.from({ length: selectedBoxSize }).map((__, i) => (
            <span key={i} className={`text-xl ${colorClass}`}>
              {emoji}
            </span>
          ))}
        </div>
      ));
      const leftovers = Array.from({ length: leftover }).map((_, i) => (
        <span key={i} className={`text-xl ${colorClass} opacity-50`}>
          {emoji}
        </span>
      ));
      return (
        <div className="flex flex-wrap justify-center items-start gap-1">
          {fullGroups}
          {leftover > 0 && <div className="p-1 m-0.5 rounded-md border-2 border-dashed border-red-400 flex flex-wrap justify-center items-center">{leftovers}</div>}
        </div>
      );
    }
  };


  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        Find the GCD of {num1}, {num2}, and {num3}
      </h3>
      <p className="text-lg text-neutral-text_muted mb-6 text-center">
        Use the slider to choose a box size. Can it group all three types evenly?
      </p>

      <div className="w-full mb-8">
        <label htmlFor="boxSizeSlider" className="block text-center text-xl font-bold mb-3">
          Box Size: <span className="text-brand-primary">{selectedBoxSize}</span>
        </label>
        <input
          id="boxSizeSlider"
          type="range"
          min="1"
          max={maxPossibleBoxSize}
          value={selectedBoxSize}
          onChange={handleSliderChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          aria-label="Select box size"
        />
        <div className="flex justify-between text-xs text-neutral-text_muted mt-2">
          <span>1</span>
          <span>{maxPossibleBoxSize}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 w-full mb-8">
        <div className="flex flex-col items-center">
          <p className="font-bold text-neutral-text mb-2">{num1} {emoji1}</p>
          <div className="bg-green-50 p-3 rounded-lg min-h-[80px] flex flex-wrap justify-center items-center">
            {renderObjects(num1, emoji1, 'text-green-700')}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-bold text-neutral-text mb-2">{num2} {emoji2}</p>
          <div className="bg-yellow-50 p-3 rounded-lg min-h-[80px] flex flex-wrap justify-center items-center">
            {renderObjects(num2, emoji2, 'text-yellow-700')}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-bold text-neutral-text mb-2">{num3} {emoji3}</p>
          <div className="bg-red-50 p-3 rounded-lg min-h-[80px] flex flex-wrap justify-center items-center">
            {renderObjects(num3, emoji3, 'text-red-700')}
          </div>
        </div>
      </div>

      <div className="w-full bg-gray-100 p-4 rounded-lg border border-neutral-border shadow-inner text-sm">
        <h4 className="font-bold text-neutral-text mb-2">Divisors:</h4>
        <p className="text-neutral-text_muted">
          {emoji1} {num1}: {divisors1.join(', ')}
        </p>
        <p className="text-neutral-text_muted">
          {emoji2} {num2}: {divisors2.join(', ')}
        </p>
        <p className="text-neutral-text_muted">
          {emoji3} {num3}: {divisors3.join(', ')}
        </p>
        <p className="font-bold text-neutral-text mt-3">
          Common: {commonDivisors.join(', ')} &rarr; GCD = <span className="text-brand-primary">{correctGCD}</span>
        </p>
      </div>
      
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'none' && message && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
       {feedback === 'none' && !message && (
        <p className="text-sm text-neutral-text_muted mt-4">Adjust the slider to find the Greatest Common Divisor.</p>
      )}
    </div>
  );
};

export default GCDThreeSetsWidget;
