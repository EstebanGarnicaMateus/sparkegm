
import React, { useState, useEffect, useCallback } from 'react';
import { PemdasComplexParenthesesConfig } from '../types';
import Button from './Button';

interface PemdasComplexParenthesesWidgetProps extends PemdasComplexParenthesesConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface ExpressionPart {
  type: 'text' | 'parentheses';
  value: string;
  id?: 'A' | 'B';
  resolvedValue?: number;
  color?: string;
}

const PemdasComplexParenthesesWidget: React.FC<PemdasComplexParenthesesWidgetProps> = ({
  expression,
  parenthesesGroupA,
  parenthesesGroupB,
  mainOperation,
  correctAnswer,
  question,
  onCompletion,
}) => {
  const [expressionParts, setExpressionParts] = useState<ExpressionPart[]>([
    { type: 'parentheses', value: `(${parenthesesGroupA.operation})`, id: 'A', color: parenthesesGroupA.color },
    { type: 'text', value: ` ${mainOperation} ` },
    { type: 'parentheses', value: `(${parenthesesGroupB.operation})`, id: 'B', color: parenthesesGroupB.color },
  ]);
  const [activeGroup, setActiveGroup] = useState<'A' | 'B' | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [incorrectDetail, setIncorrectDetail] = useState<string | null>(null);
  const [finalAnswerInput, setFinalAnswerInput] = useState('');

  const isGroupAResolved = expressionParts.find(p => p.id === 'A' && p.resolvedValue !== undefined);
  const isGroupBResolved = expressionParts.find(p => p.id === 'B' && p.resolvedValue !== undefined);
  const allParenthesesResolved = isGroupAResolved && isGroupBResolved;

  useEffect(() => {
    if (allParenthesesResolved && parseInt(finalAnswerInput) === correctAnswer) {
      setFeedback('correct');
      onCompletion(true);
    } else if (allParenthesesResolved && finalAnswerInput !== '') {
      setFeedback('incorrect');
      setIncorrectDetail(`The final result ${finalAnswerInput} is incorrect. The correct result is ${correctAnswer}.`);
      onCompletion(false);
    } else {
      onCompletion(false);
    }
  }, [allParenthesesResolved, finalAnswerInput, correctAnswer, onCompletion]);

  const handleGroupClick = useCallback((id: 'A' | 'B') => {
    if (feedback !== 'none') return; // Don't allow interaction if feedback is active
    setActiveGroup(id);
    const groupToResolve = id === 'A' ? parenthesesGroupA : parenthesesGroupB;
    
    setExpressionParts(prevParts => prevParts.map(p => 
      p.id === id ? { ...p, resolvedValue: groupToResolve.result } : p
    ));
    setFeedback('none');
    setIncorrectDetail(null);
  }, [parenthesesGroupA, parenthesesGroupB, feedback]);

  const handleFinalSolve = () => {
    if (allParenthesesResolved) {
      // Prompt for final answer
    }
  };

  const resetWidget = useCallback(() => {
    setExpressionParts([
      { type: 'parentheses', value: `(${parenthesesGroupA.operation})`, id: 'A', color: parenthesesGroupA.color },
      { type: 'text', value: ` ${mainOperation} ` },
      { type: 'parentheses', value: `(${parenthesesGroupB.operation})`, id: 'B', color: parenthesesGroupB.color },
    ]);
    setActiveGroup(null);
    setFeedback('none');
    setIncorrectDetail(null);
    setFinalAnswerInput('');
  }, [parenthesesGroupA, parenthesesGroupB, mainOperation]);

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

  const currentDisplayString = expressionParts.map(p => {
    if (p.type === 'parentheses' && p.resolvedValue !== undefined) {
      return p.resolvedValue;
    }
    return p.value;
  }).join('');

  const renderCurrentExpression = () => (
    <div className="flex justify-center items-center text-3xl font-extrabold flex-wrap">
      {expressionParts.map((p, index) => {
        if (p.type === 'parentheses') {
          const isResolved = p.resolvedValue !== undefined;
          const isInteractable = !isResolved && feedback === 'none';
          return (
            <span 
              key={p.id} 
              className={`p-2 rounded-md transition-all duration-200
                ${isResolved ? `text-${p.color} bg-white` : `bg-${p.color} text-white hover:opacity-80`}
                ${isInteractable ? 'cursor-pointer shadow-md active:scale-95' : 'cursor-default'}
              `}
              onClick={isInteractable ? () => handleGroupClick(p.id!) : undefined}
              aria-label={isInteractable ? `Solve ${p.value}` : `Resolved value: ${p.resolvedValue}`}
            >
              {isResolved ? p.resolvedValue : p.value}
            </span>
          );
        }
        return <span key={index} className="text-neutral-text">{p.value}</span>;
      })}
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        Solve: <span className="text-brand-primary">{expression}</span>
      </h3>

      <div className="w-full text-center mb-6">
        <p className="text-xl font-semibold text-neutral-text_muted mb-4">
          Current Step: 
        </p>
        {renderCurrentExpression()}

        {!allParenthesesResolved && (
          <div className="mt-6 p-4 bg-blue-100 rounded-lg text-blue-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">Parentheses first! Click on the group you want to solve.</p>
            <p className="text-xs text-neutral-text_muted mt-2">{question}</p>
          </div>
        )}

        {allParenthesesResolved && (
          <div className="mt-6 p-4 bg-green-100 rounded-lg text-green-800 font-semibold text-sm animate-bounce-in">
            <p className="mb-2">Both parentheses resolved! Now, what is the result of:</p>
            <span className="text-3xl font-extrabold text-green-800">{currentDisplayString}</span>
            <div className="mt-4 p-4 bg-white rounded-lg border border-neutral-border shadow-md text-center w-full">
                <p className="text-lg text-neutral-text_muted mb-3 font-semibold">
                What is the final result?
                </p>
                <input 
                type="number" 
                value={finalAnswerInput}
                onChange={(e) => setFinalAnswerInput(e.target.value)}
                className="mt-2 text-4xl font-bold text-center w-32 border-b-4 border-blue-500 focus:outline-none bg-transparent"
                placeholder="?"
                aria-label="Enter your final answer"
                />
            </div>
          </div>
        )}
      </div>

      {renderFeedback()}
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Excellent! You've solved complex parentheses.
        </div>
      )}
    </div>
  );
};

export default PemdasComplexParenthesesWidget;