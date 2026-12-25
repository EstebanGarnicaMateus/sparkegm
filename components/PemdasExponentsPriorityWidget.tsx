
import React, { useState, useEffect, useCallback } from 'react';
import { PemdasExponentsPriorityConfig } from '../types';
import Button from './Button';

interface PemdasExponentsPriorityWidgetProps extends PemdasExponentsPriorityConfig {
  onCompletion: (isComplete: boolean) => void;
}

const PemdasExponentsPriorityWidget: React.FC<PemdasExponentsPriorityWidgetProps> = ({
  expression,
  exponentSegment,
  correctAnswer,
  question,
  pemdasHierarchy,
  onCompletion,
}) => {
  const [currentDisplay, setCurrentDisplay] = useState(expression);
  const [step, setStep] = useState(0); // 0: initial, 1: exponent active, 2: exponent expanded, 3: final solved
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [incorrectDetail, setIncorrectDetail] = useState<string | null>(null);
  const [finalAnswerInput, setFinalAnswerInput] = useState('');
  const [showHint, setShowHint] = useState(false);

  const expressionParts = currentDisplay.split(' ');
  const exponentIndex = expressionParts.findIndex(part => part.includes('²')); // find '3²'

  useEffect(() => {
    if (step === 3 && parseInt(finalAnswerInput) === correctAnswer) {
      setFeedback('correct');
      onCompletion(true);
    } else if (step === 3 && finalAnswerInput !== '') {
      setFeedback('incorrect');
      setIncorrectDetail(`The final result ${finalAnswerInput} is incorrect. The correct result is ${correctAnswer}.`);
      onCompletion(false);
    } else {
      onCompletion(false);
    }
  }, [step, finalAnswerInput, correctAnswer, onCompletion]);

  const handleExponentClick = () => {
    if (step === 0) {
      setStep(1); // Exponent is active, ready to expand
      setFeedback('none');
      setIncorrectDetail(null);
      setShowHint(false);
    }
  };

  const handleExpandExponent = () => {
    if (step === 1) {
      const newDisplay = expression.replace(`${exponentSegment.base}²`, `${exponentSegment.result}`);
      setCurrentDisplay(newDisplay);
      setStep(2); // Exponent expanded and solved
      setFeedback('none');
      setIncorrectDetail(null);
    }
  };

  const handleAttemptIncorrectOperation = () => {
    if (step === 0) {
      setFeedback('incorrect');
      setIncorrectDetail(`Hold on! In "${expression}", the exponent (${exponentSegment.base}²) has priority over addition. Solve it first.`);
      setShowHint(true);
    }
  };

  const handleFinalSolve = () => {
    if (step === 2) {
      setStep(3); // Awaiting final input
    }
  };

  const resetWidget = useCallback(() => {
    setCurrentDisplay(expression);
    setStep(0);
    setFeedback('none');
    setIncorrectDetail(null);
    setFinalAnswerInput('');
    setShowHint(false);
  }, [expression]);

  const renderFeedback = () => {
    if (feedback === 'incorrect' && incorrectDetail) {
      return (
        <div className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg shadow-inner text-sm animate-bounce-in">
          <h4 className="font-bold text-lg mb-2">Hold on!</h4>
          <p className="mb-3">{incorrectDetail}</p>
          {showHint && (
            <p className="font-semibold mb-3">Hint: {question}</p>
          )}
          <Button onClick={resetWidget} className="mt-4 bg-red-600 text-white shadow-red-700 active:shadow-red-800">Try Again</Button>
        </div>
      );
    }
    return null;
  };

  const renderPemdasPyramid = () => (
    <div className="w-full max-w-[200px] bg-gray-50 p-4 rounded-lg shadow-md mt-6 text-center border border-neutral-border">
      <h5 className="font-bold text-neutral-text_muted mb-2 text-sm">PEMDAS Hierarchy</h5>
      <div className="flex flex-col items-center">
        {pemdasHierarchy.map((rule, idx) => (
          <div key={idx} className={`w-full py-1 text-xs font-bold 
            ${idx === 0 ? 'bg-purple-200 text-purple-800 rounded-t-md' : ''}
            ${idx === 1 ? 'bg-yellow-200 text-yellow-800' : ''}
            ${idx === 2 ? 'bg-blue-200 text-blue-800' : ''}
            ${idx === 3 ? 'bg-green-200 text-green-800 rounded-b-md' : ''}
            ${idx === 1 && step > 0 ? 'border-2 border-yellow-500 animate-pulse' : ''}
            relative z-[1]`}
            style={{ marginBottom: idx < pemdasHierarchy.length - 1 ? '2px' : '0' }}
          >
            {rule}
            {idx === 1 && (
                 <span className="absolute -right-8 -top-3 text-2xl animate-sparkle" style={{'--animation-delay': '0.5s'} as React.CSSProperties}>🚀</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        Solve: <span className="text-brand-primary">{expression}</span>
      </h3>

      <div className="w-full text-center mb-6">
        <p className="text-xl font-semibold text-neutral-text_muted mb-4">
          Current Step: <span className="text-blue-600">{currentDisplay}</span>
        </p>

        {step === 0 && (
          <div className="p-4 bg-blue-100 rounded-lg text-blue-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">Which operation should you solve first?</p>
            <div className="flex justify-center items-center space-x-4 mt-4">
              <button 
                className="text-2xl font-bold cursor-pointer inline-block p-2 rounded-md bg-red-200 hover:bg-red-300 transition-colors"
                onClick={handleAttemptIncorrectOperation}
                aria-label="Attempt to add 4 and 3"
              >
                4 + 3
              </button>
              <button 
                className="text-2xl font-bold cursor-pointer inline-block p-2 rounded-md bg-yellow-200 hover:bg-yellow-300 transition-colors relative"
                onClick={handleExponentClick}
                aria-label={`Activate operation ${exponentSegment.base} squared`}
              >
                {exponentSegment.base}²
                 <span className="absolute -right-6 -top-2 text-2xl animate-sparkle">🚀</span>
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="p-4 bg-yellow-100 rounded-lg text-yellow-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">The exponent is active! How does {exponentSegment.base}² expand?</p>
            <span className="text-3xl font-extrabold text-yellow-800">
                {exponentSegment.base} × {exponentSegment.base} = {exponentSegment.result}
            </span>
            <Button onClick={handleExpandExponent} className="mt-4 bg-yellow-600 text-white shadow-yellow-700 active:shadow-yellow-800">
              Solve Exponent
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="p-4 bg-green-100 rounded-lg text-green-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">Great! The expression is now:</p>
            <span className="text-3xl font-extrabold text-green-800">{currentDisplay}</span>
            <Button onClick={handleFinalSolve} className="mt-4 bg-green-600 text-white shadow-green-700 active:shadow-green-800">
              Final Solve
            </Button>
          </div>
        )}
        
        {step === 3 && (
          <div className="p-4 bg-white rounded-lg border border-neutral-border shadow-md text-center w-full">
            <p className="text-lg text-neutral-text_muted mb-3 font-semibold">What is the final result?</p>
            <input 
              type="number" 
              value={finalAnswerInput}
              onChange={(e) => setFinalAnswerInput(e.target.value)}
              className="mt-2 text-4xl font-bold text-center w-32 border-b-4 border-blue-500 focus:outline-none bg-transparent"
              placeholder="?"
              aria-label="Enter your final answer"
            />
          </div>
        )}
      </div>

      {renderFeedback()}
      {renderPemdasPyramid()}

      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Great! You've mastered exponent priority.
        </div>
      )}
    </div>
  );
};

export default PemdasExponentsPriorityWidget;