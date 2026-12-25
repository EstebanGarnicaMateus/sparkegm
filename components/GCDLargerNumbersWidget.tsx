import React, { useState, useEffect, useCallback } from 'react';
import { GCDLargerNumbersConfig } from '../types';
import Button from './Button';
import { CheckIcon, CloseIcon } from './Icons';

interface GCDLargerNumbersWidgetProps extends GCDLargerNumbersConfig {
  onCompletion: (isComplete: boolean) => void;
}

const GCDLargerNumbersWidget: React.FC<GCDLargerNumbersWidgetProps> = ({
  num1,
  num2,
  correctGCD,
  guidedSteps,
  onCompletion,
}) => {
  const [divisorInput, setDivisorInput] = useState<string>('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [detailMessage, setDetailMessage] = useState<string>('');
  const [checkedDivisors, setCheckedDivisors] = useState<Set<number>>(new Set());

  // Derive divisors of the smaller number (num1) for suggestions
  const getDivisors = useCallback((num: number): number[] => {
    const divs = [];
    for (let i = 1; i <= num; i++) {
      if (num % i === 0) {
        divs.push(i);
      }
    }
    return divs.sort((a, b) => b - a); // Sort descending
  }, []);

  const num1Divisors = getDivisors(num1);

  useEffect(() => {
    if (feedback === 'correct') {
      onCompletion(true);
    } else {
      onCompletion(false);
    }
  }, [feedback, onCompletion]);

  const handleCheckDivisor = useCallback(() => {
    const currentDivisor = parseInt(divisorInput);
    if (isNaN(currentDivisor) || currentDivisor <= 0) {
      setFeedback('incorrect');
      setDetailMessage('Please enter a valid positive number to check.');
      return;
    }

    setCheckedDivisors(prev => new Set(prev).add(currentDivisor));

    const dividesNum1 = num1 % currentDivisor === 0;
    const dividesNum2 = num2 % currentDivisor === 0;

    if (dividesNum1 && dividesNum2) {
      if (currentDivisor === correctGCD) {
        setFeedback('correct');
        setDetailMessage(`Fantastic! ${currentDivisor} divides both ${num1} and ${num2} evenly. It is the GREATEST common divisor!`);
      } else {
        setFeedback('none'); // Still correct, but not the GCD yet
        setDetailMessage(`${currentDivisor} divides both! That's a common divisor. Can you find a LARGER one?`);
        // FIX: Explicitly cast the results of indexOf to number using the unary plus operator.
        // This addresses a misleading TypeScript error regarding arithmetic operations on potentially unknown types,
        // even though indexOf returns a number. It ensures the comparison context is strictly numeric.
        if (+num1Divisors.indexOf(currentDivisor) > +num1Divisors.indexOf(correctGCD)) {
            setDetailMessage(`${currentDivisor} divides both! But it's not the greatest. Try a smaller divisor from ${num1} (or a larger one if you haven't found a common yet) if you followed the strategy.`);
        }
      }
    } else {
      setFeedback('incorrect');
      let msg = `${currentDivisor} does not divide `;
      if (!dividesNum1) msg += num1;
      if (!dividesNum1 && !dividesNum2) msg += ' and ';
      if (!dividesNum2) msg += num2;
      msg += ' evenly. Try another divisor.';
      setDetailMessage(msg);
    }
  
    setDivisorInput(''); // Clear input after check
  }, [divisorInput, num1, num2, correctGCD, num1Divisors]);

  const handleNextGuidedStep = () => {
    if (currentStepIndex < guidedSteps.length) {
      setDivisorInput(String(guidedSteps[currentStepIndex]));
      setCurrentStepIndex(prev => prev + 1);
      setFeedback('none');
      setDetailMessage('Enter this divisor and click "Check" to see if it works.');
    } else {
        setDetailMessage('You have gone through all suggested steps. Now, try to find the GCD yourself!');
    }
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        GCD of {num1} and {num2}
      </h3>
      <p className="text-lg text-neutral-text_muted mb-6 text-center">
        Enter a number to check if it divides both {num1} and {num2} evenly.
      </p>

      <div className="w-full flex items-center space-x-3 mb-6">
        <input
          type="number"
          value={divisorInput}
          onChange={(e) => setDivisorInput(e.target.value)}
          className="flex-grow p-3 text-2xl font-bold text-center border-b-4 border-brand-primary focus:outline-none bg-transparent"
          placeholder="Enter divisor"
          aria-label="Enter a divisor to check"
        />
        <Button onClick={handleCheckDivisor} className="!w-auto px-6 py-3 !text-base">
          Check
        </Button>
      </div>

      {detailMessage && (
        <div className={`mt-4 p-3 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in
          ${feedback === 'correct' ? 'bg-green-50 text-green-800' : feedback === 'incorrect' ? 'bg-red-50 text-red-800' : 'bg-blue-50 text-blue-800'}`}>
          {detailMessage}
        </div>
      )}

      {feedback !== 'correct' && currentStepIndex < guidedSteps.length && (
        <Button onClick={handleNextGuidedStep} variant="secondary" className="mt-6 !w-auto px-6 py-3 !text-base">
          Show Next Guided Step ({currentStepIndex + 1}/{guidedSteps.length})
        </Button>
      )}

      {feedback !== 'correct' && currentStepIndex >= guidedSteps.length && (
          <p className="text-sm text-neutral-text_muted mt-4 text-center">
            No more guided steps. Keep trying to find the GCD by checking divisors! Remember to start from larger divisors of {num1} and work downwards.
          </p>
      )}

      <div className="mt-8 w-full">
        <h4 className="font-bold text-lg text-neutral-text mb-3">Divisor Check History:</h4>
        <ul className="space-y-2">
          {Array.from(checkedDivisors).sort((a,b) => b-a).map((div: number, idx: number) => {
            const dividesN1 = num1 % div === 0;
            const dividesN2 = num2 % div === 0;
            const isGCD = div === correctGCD;
            return (
              <li key={idx} className={`flex items-center p-2 rounded-md ${isGCD ? 'bg-green-100' : dividesN1 && dividesN2 ? 'bg-blue-100' : 'bg-red-100'}`}>
                <span className="font-semibold mr-2">{div}</span>
                <span className={`text-sm flex-grow`}>
                  {num1}: {dividesN1 ? <CheckIcon className="inline w-4 h-4 text-green-600" /> : <CloseIcon className="inline w-4 h-4 text-red-600" />}
                  {num2}: {dividesN2 ? <CheckIcon className="inline w-4 h-4 text-green-600" /> : <CloseIcon className="inline w-4 h-4 text-red-600" />}
                </span>
                {isGCD && <span className="font-bold text-green-800 text-xs">GCD!</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default GCDLargerNumbersWidget;