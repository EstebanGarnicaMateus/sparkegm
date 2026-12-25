
import React, { useState, useEffect, useCallback } from 'react';
import { PemdasParenthesesDiscoveryConfig } from '../types';
import Button from './Button';

interface PemdasParenthesesDiscoveryWidgetProps extends PemdasParenthesesDiscoveryConfig {
  onCompletion: (isComplete: boolean) => void;
}

const PemdasParenthesesDiscoveryWidget: React.FC<PemdasParenthesesDiscoveryWidgetProps> = ({
  expression,
  parenthesizedSegment,
  correctAnswer,
  question,
  onCompletion,
}) => {
  const [currentDisplay, setCurrentDisplay] = useState(expression);
  const [step, setStep] = useState(0); // 0: initial, 1: parentheses active, 2: parentheses solved, 3: final solved
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [incorrectDetail, setIncorrectDetail] = useState<string | null>(null);
  const [finalAnswerInput, setFinalAnswerInput] = useState('');

  const initialExpressionParts = [
    expression.substring(0, parenthesizedSegment.start),
    expression.substring(parenthesizedSegment.start, parenthesizedSegment.end + 1),
    expression.substring(parenthesizedSegment.end + 1),
  ];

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

  const handleParenthesesClick = () => {
    if (step === 0) {
      setStep(1); // Activate parentheses step
      setFeedback('none');
      setIncorrectDetail(null);
    }
  };

  const handleSolveParentheses = () => {
    if (step === 1) {
      setCurrentDisplay(`${initialExpressionParts[0]} ${parenthesizedSegment.result} ${initialExpressionParts[2]}`);
      setStep(2); // Parentheses solved
      setFeedback('none');
      setIncorrectDetail(null);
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
  }, [expression]);

  const renderFeedback = () => {
    if (feedback === 'incorrect' && incorrectDetail) {
      return (
        <div className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg shadow-inner text-sm animate-bounce-in">
          <h4 className="font-bold text-lg mb-2">Hold on!</h4>
          <p className="mb-3">{incorrectDetail}</p>
          <Button onClick={resetWidget} className="mt-4 bg-red-600 text-white shadow-red-700 active:shadow-red-800">Try Again</Button>
        </div>
      );
    }
    return null;
  };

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
            <p className="mb-2">Click on the operation inside the parentheses to start.</p>
            <span 
              className="text-2xl font-bold cursor-pointer inline-block p-2 rounded-md bg-blue-200 hover:bg-blue-300 transition-colors"
              onClick={handleParenthesesClick}
              aria-label={`Activate operation ${parenthesizedSegment.operation}`}
            >
              ( {parenthesizedSegment.operation} )
            </span>
          </div>
        )}

        {step === 1 && (
          <div className="p-4 bg-yellow-100 rounded-lg text-yellow-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">The parentheses are glowing! First, solve: </p>
            <span className="text-3xl font-extrabold text-yellow-800">{parenthesizedSegment.operation}</span>
            <Button onClick={handleSolveParentheses} className="mt-4 bg-yellow-600 text-white shadow-yellow-700 active:shadow-yellow-800">
              Solve {parenthesizedSegment.operation}
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="p-4 bg-green-100 rounded-lg text-green-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">Great! The expression is now:</p>
            <span className="text-3xl font-extrabold text-green-800">{initialExpressionParts[0]} {parenthesizedSegment.result} {initialExpressionParts[2]}</span>
            <Button onClick={handleFinalSolve} className="mt-4 bg-green-600 text-white shadow-green-700 active:shadow-green-800">
              Final Solve
            </Button>
          </div>
        )}
        
        {step === 3 && (
          <div className="p-4 bg-white rounded-lg border border-neutral-border shadow-md text-center w-full">
            <p className="text-lg text-neutral-text_muted mb-3 font-semibold">{question}</p>
            <input 
              type="number" 
              value={finalAnswerInput}
              onChange={(e) => setFinalAnswerInput(e.target.value)}
              className="mt-2 text-4xl font-bold text-center w-32 border-b-4 border-blue-500 focus:outline-none bg-transparent"
              placeholder="?"
              aria-label="Enter your final answer"
            />
             <p className="text-sm text-neutral-text_muted mt-3">Analogy: "Parentheses are like an ambulance: they have absolute priority!"</p>
          </div>
        )}
      </div>

      {renderFeedback()}
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Great! Parentheses are the superheroes of order.
        </div>
      )}
    </div>
  );
};

export default PemdasParenthesesDiscoveryWidget;