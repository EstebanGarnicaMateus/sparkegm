
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GCDEuclideanAlgorithmConfig, EuclideanStep } from '../types';
import Button from './Button';
import { CheckIcon, CloseIcon } from './Icons';

interface GCDEuclideanAlgorithmWidgetProps extends GCDEuclideanAlgorithmConfig {
  onCompletion: (isComplete: boolean) => void;
}

const GCDEuclideanAlgorithmWidget: React.FC<GCDEuclideanAlgorithmWidgetProps> = ({
  num1,
  num2,
  correctGCD,
  steps: predefinedSteps, // Optional predefined steps for animation
  predictionQuestion,
  predictionAnswer,
  onCompletion,
}) => {
  const [currentDividend, setCurrentDividend] = useState(num1);
  const [currentDivisor, setCurrentDivisor] = useState(num2);
  const [remainderInput, setRemainderInput] = useState<string>('');
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [message, setMessage] = useState<string>('');
  const [stepHistory, setStepHistory] = useState<EuclideanStep[]>([]);
  const [hasPredicted, setHasPredicted] = useState(false);
  const [predictionInput, setPredictionInput] = useState<string>('');
  const [predictionFeedback, setPredictionFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // For predefined steps

  // Function to calculate a single Euclidean step
  const calculateEuclideanStep = useCallback((a: number, b: number): EuclideanStep => {
    const quotient = Math.floor(a / b);
    const remainder = a % b;
    return { dividend: a, divisor: b, quotient, remainder };
  }, []);

  // Determine if the algorithm is complete
  const isAlgorithmComplete = useMemo(() => {
    const lastStep = stepHistory[stepHistory.length - 1];
    return lastStep && lastStep.remainder === 0;
  }, [stepHistory]);

  // Check for completion based on the entire algorithm
  useEffect(() => {
    if (isAlgorithmComplete) {
      if (stepHistory[stepHistory.length - 2]?.divisor === correctGCD) { // The divisor from the step before remainder 0
        setFeedback('correct');
        setMessage(`Eureka! The remainder is 0. The last divisor, ${correctGCD}, is the GCD!`);
        onCompletion(true);
      } else {
        // This case should ideally not be reached if correctGCD is correctly set and algorithm is followed.
        setFeedback('incorrect');
        setMessage(`Algorithm completed, but the result is not what was expected. Review your steps.`);
        onCompletion(false);
      }
    } else {
      setFeedback('none');
      if (stepHistory.length === 0) {
        setMessage(`Divide ${currentDividend} by ${currentDivisor} and enter the remainder.`);
      } else {
        setMessage(`Now divide the previous divisor (${currentDivisor}) by the remainder (${stepHistory[stepHistory.length - 1].remainder}) and find the new remainder.`);
      }
      onCompletion(false);
    }
  }, [isAlgorithmComplete, stepHistory, correctGCD, onCompletion, currentDividend, currentDivisor]);

  const handleRemainderSubmit = useCallback(() => {
    const enteredRemainder = parseInt(remainderInput);
    if (isNaN(enteredRemainder) || enteredRemainder < 0) {
      setFeedback('incorrect');
      setMessage('Please enter a valid non-negative number for the remainder.');
      return;
    }

    const calculatedStep = calculateEuclideanStep(currentDividend, currentDivisor);

    if (enteredRemainder === calculatedStep.remainder) {
      setStepHistory(prev => [...prev, calculatedStep]);
      setRemainderInput('');
      setFeedback('none');
      setMessage('');

      if (calculatedStep.remainder === 0) {
        // Algorithm finished, useEffect will handle final completion logic
      } else {
        setCurrentDividend(currentDivisor);
        setCurrentDivisor(calculatedStep.remainder);
      }
    } else {
      setFeedback('incorrect');
      setMessage(`Incorrect remainder. For ${currentDividend} ÷ ${currentDivisor}, the remainder should be ${calculatedStep.remainder}. Try again!`);
    }
  }, [remainderInput, currentDividend, currentDivisor, calculateEuclideanStep]);

  const handleReset = useCallback(() => {
    setCurrentDividend(num1);
    setCurrentDivisor(num2);
    setRemainderInput('');
    setFeedback('none');
    setMessage('');
    setStepHistory([]);
    setHasPredicted(false);
    setPredictionInput('');
    setPredictionFeedback('none');
    setCurrentStepIndex(0);
  }, [num1, num2]);

  const handlePredictionSubmit = useCallback(() => {
    const enteredPrediction = parseInt(predictionInput);
    if (isNaN(enteredPrediction) || enteredPrediction <= 0) {
      setPredictionFeedback('incorrect');
      setMessage('Please enter a valid positive number for your prediction.');
      return;
    }

    if (enteredPrediction === predictionAnswer) {
      setPredictionFeedback('correct');
      setMessage('Your prediction is correct! Now proceed with the algorithm.');
    } else {
      setPredictionFeedback('incorrect');
      setMessage(`Your prediction is incorrect. The correct answer is ${predictionAnswer}. Don't worry, you can still proceed with the algorithm!`);
    }
    setHasPredicted(true);
  }, [predictionInput, predictionAnswer]);

  const handleAdvancePredefinedStep = useCallback(() => {
    if (!predefinedSteps || currentStepIndex >= predefinedSteps.length) return;

    const step = predefinedSteps[currentStepIndex];
    setStepHistory(prev => [...prev, step]);
    
    if (step.remainder === 0) {
        // Algorithm finished
        // useEffect will trigger completion
    } else {
        setCurrentDividend(step.divisor);
        setCurrentDivisor(step.remainder);
    }
    setCurrentStepIndex(prev => prev + 1);
    setFeedback('none'); // Clear feedback to allow progression
    setMessage('');
  }, [predefinedSteps, currentStepIndex]);

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        GCD of {num1} and {num2} (Euclidean Algorithm)
      </h3>
      <p className="text-lg text-neutral-text_muted mb-6 text-center">
        Find the Greatest Common Divisor by performing successive divisions.
      </p>

      {predictionQuestion && !hasPredicted && (
        <div className="w-full p-4 bg-yellow-50 rounded-lg border border-yellow-200 mb-6 animate-bounce-in">
          <p className="text-lg font-bold text-yellow-800 mb-3">{predictionQuestion}</p>
          <input
            type="number"
            value={predictionInput}
            onChange={(e) => setPredictionInput(e.target.value)}
            className="w-24 p-2 text-center bg-white border-b-2 border-yellow-500 font-bold text-xl focus:outline-none"
            placeholder="?"
            aria-label="Enter your prediction"
          />
          <Button onClick={handlePredictionSubmit} className="mt-4 !w-auto px-6 py-3 !text-sm bg-yellow-600 shadow-yellow-700 active:shadow-yellow-800">
            Submit Prediction
          </Button>
          {predictionFeedback === 'incorrect' && <p className="text-red-800 text-sm mt-2">{message}</p>}
          {predictionFeedback === 'correct' && <p className="text-green-800 text-sm mt-2">{message}</p>}
        </div>
      )}

      {hasPredicted && !isAlgorithmComplete && (
        <div className="w-full p-4 bg-blue-50 rounded-lg border border-blue-200 mb-6">
          <p className="text-lg font-bold text-blue-800 mb-3">
            Step {stepHistory.length + 1}: {currentDividend} ÷ {currentDivisor}
          </p>
          {!predefinedSteps ? ( // Manual input mode
            <>
              <label htmlFor="remainderInput" className="sr-only">Enter remainder</label>
              <input
                id="remainderInput"
                type="number"
                value={remainderInput}
                onChange={(e) => setRemainderInput(e.target.value)}
                className="w-24 p-2 text-center bg-white border-b-2 border-blue-500 font-bold text-xl focus:outline-none"
                placeholder="R?"
                aria-label="Enter the remainder"
              />
              <Button onClick={handleRemainderSubmit} className="mt-4 !w-auto px-6 py-3 !text-sm">
                Next Step
              </Button>
            </>
          ) : ( // Predefined steps mode
            <Button onClick={handleAdvancePredefinedStep} className="mt-4 !w-auto px-6 py-3 !text-sm">
              Show Next Step
            </Button>
          )}
        </div>
      )}

      {message && feedback !== 'correct' && (
        <div className={`mt-4 p-3 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in
          ${feedback === 'incorrect' ? 'bg-red-50 text-red-800' : 'bg-blue-50 text-blue-800'}`}>
          {message}
        </div>
      )}

      {isAlgorithmComplete && feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}

      {stepHistory.length > 0 && (
        <div className="mt-8 w-full bg-gray-100 p-4 rounded-lg border border-neutral-border shadow-inner">
          <h4 className="font-bold text-lg text-neutral-text mb-3">Algorithm Steps:</h4>
          <ul className="space-y-2">
            {stepHistory.map((step, idx) => (
              <li key={idx} className="flex justify-between items-center bg-white p-2 rounded-md shadow-sm text-neutral-text text-sm">
                <span>
                  {step.dividend} ÷ {step.divisor} = {step.quotient} R {step.remainder}
                </span>
                {step.remainder === 0 && <span className="font-bold text-green-800">GCD Found!</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Button onClick={handleReset} variant="secondary" className="mt-8 !w-auto px-6 py-3 !text-sm">
        Reset
      </Button>
    </div>
  );
};

export default GCDEuclideanAlgorithmWidget;
