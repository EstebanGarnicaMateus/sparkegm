
import React, { useState, useEffect, useCallback } from 'react';
import { GCDBasicObjectsConfig } from '../types';
import Button from './Button';

interface GCDBasicObjectsWidgetProps extends GCDBasicObjectsConfig {
  onCompletion: (isComplete: boolean) => void;
}

const GCDBasicObjectsWidget: React.FC<GCDBasicObjectsWidgetProps> = ({
  num1,
  num2,
  emoji1,
  emoji2,
  correctGCD,
  testBoxSizes,
  onCompletion,
}) => {
  const [selectedBoxSize, setSelectedBoxSize] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [message, setMessage] = useState<string>('');

  const handleBoxSelect = useCallback((size: number) => {
    setSelectedBoxSize(size);
    setFeedback('none'); // Reset feedback on new selection
    setMessage('');

    const dividesNum1 = num1 % size === 0;
    const dividesNum2 = num2 % size === 0;

    if (dividesNum1 && dividesNum2) {
      if (size === correctGCD) {
        setFeedback('correct');
        setMessage(`Amazing! ${size} exactly divides ${num1} (${num1 / size} groups) and ${num2} (${num2 / size} groups)! This is the GREATEST common divisor!`);
        onCompletion(true);
      } else {
        setFeedback('none');
        setMessage(`${size} divides both! It's a common divisor. Can you find a LARGER one?`);
        onCompletion(false); // Not the final GCD yet
      }
    } else if (dividesNum1) {
      setFeedback('incorrect');
      setMessage(`Not quite. ${size} divides ${num1} but leaves a remainder for ${num2}. Try another size!`);
      onCompletion(false);
    } else if (dividesNum2) {
      setFeedback('incorrect');
      setMessage(`Not quite. ${size} divides ${num2} but leaves a remainder for ${num1}. Try another size!`);
      onCompletion(false);
    } else {
      setFeedback('incorrect');
      setMessage(`No, ${size} doesn't divide either ${num1} or ${num2} evenly. Try another size!`);
      onCompletion(false);
    }
  }, [num1, num2, correctGCD, onCompletion]);

  const renderObjects = (count: number, emoji: string, colorClass: string) => {
    const objects = Array.from({ length: count }).map((_, i) => (
      <span key={i} className={`text-xl ${colorClass}`}>
        {emoji}
      </span>
    ));

    if (selectedBoxSize && count % selectedBoxSize === 0) {
      const numGroups = count / selectedBoxSize;
      const groups = Array.from({ length: numGroups }).map((_, groupIdx) => (
        <div key={groupIdx} className={`p-1 m-0.5 rounded-md border-2 border-dashed border-gray-400 flex flex-wrap justify-center items-center ${feedback === 'correct' && selectedBoxSize === correctGCD ? 'border-brand-primary' : ''}`}>
          {objects.slice(groupIdx * selectedBoxSize, (groupIdx + 1) * selectedBoxSize)}
        </div>
      ));
      return <div className="flex flex-wrap justify-center items-start gap-1">{groups}</div>;
    }

    return <div className="flex flex-wrap justify-center items-start gap-1">{objects}</div>;
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        Find the GCD of {num1} and {num2}
      </h3>
      <p className="text-lg text-neutral-text_muted mb-6 text-center">
        Which box size can group all objects perfectly?
      </p>

      <div className="flex justify-around w-full mb-8">
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text mb-2">{num1} {emoji1}</p>
          <div className="bg-blue-50 p-3 rounded-lg min-h-[100px] flex flex-wrap justify-center items-center gap-1">
            {renderObjects(num1, emoji1, 'text-blue-700')}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text mb-2">{num2} {emoji2}</p>
          <div className="bg-red-50 p-3 rounded-lg min-h-[100px] flex flex-wrap justify-center items-center gap-1">
            {renderObjects(num2, emoji2, 'text-red-700')}
          </div>
        </div>
      </div>

      <div className="w-full mb-6">
        <h4 className="text-xl font-semibold text-neutral-text_muted mb-3 text-center">Try a box size:</h4>
        <div className="flex flex-wrap justify-center gap-3">
          {testBoxSizes.map((size) => (
            <Button
              key={size}
              variant={selectedBoxSize === size ? 'primary' : 'secondary'}
              onClick={() => handleBoxSelect(size)}
              className="w-20 py-2 !text-base !font-semibold" // Adjust button size for smaller numbers
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {feedback === 'incorrect' && message && (
        <div className="mt-4 p-3 bg-red-50 text-red-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'none' && message && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'none' && !selectedBoxSize && (
        <p className="text-sm text-neutral-text_muted mt-4">Select a box size to see how the objects group.</p>
      )}
    </div>
  );
};

export default GCDBasicObjectsWidget;
