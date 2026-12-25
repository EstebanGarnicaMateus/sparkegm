
import React from 'react';
import Button from './Button';
import { CheckIcon } from './Icons';

interface FeedbackSheetProps {
  isCorrect: boolean;
  explanation?: string;
  onContinue?: () => void; // Made optional as we might use onTryAgain instead
  onTryAgain?: () => void; // New prop for retrying
}

const FeedbackSheet: React.FC<FeedbackSheetProps> = ({ isCorrect, explanation, onContinue, onTryAgain }) => {
  const bgColor = isCorrect ? 'bg-green-50' : 'bg-red-50';
  const textColor = isCorrect ? 'text-neutral-text' : 'text-white';
  const iconBgColor = isCorrect ? 'bg-green-50' : 'bg-red-50'; // More subtle background for icon
  const iconColor = isCorrect ? 'text-green-800' : 'text-white';

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 animate-slide-up">
       <div className={`max-w-2xl mx-auto p-6 rounded-t-2xl shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)] ${bgColor}`}>
        <div className="flex items-center mb-4">
          <div className={`mr-3 p-1 rounded-full ${iconBgColor}`}>
            {isCorrect ? <CheckIcon className={iconColor} /> : <span className={`font-bold text-xl ${iconColor}`}>×</span>}
          </div>
          <h2 className={`text-xl font-bold ${textColor}`}>
            {isCorrect ? 'Correct!' : 'Not quite...'}
          </h2>
        </div>
        {explanation && <p className={`mb-6 text-base ${textColor}`}>{explanation}</p>}
        <Button onClick={isCorrect ? onContinue : onTryAgain}>
          {isCorrect ? 'Continue' : 'Try Again'}
        </Button>
      </div>
    </div>
  );
};

export default FeedbackSheet;