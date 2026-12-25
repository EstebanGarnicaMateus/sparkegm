
import React from 'react';
import Button from '../components/Button';
import Confetti from '../components/Confetti';
import { StarIcon } from '../components/Icons';

interface LessonCompleteScreenProps {
  xp: number;
  onContinue: () => void;
}

const LessonCompleteScreen: React.FC<LessonCompleteScreenProps> = ({ xp, onContinue }) => {
  return (
    <div className="relative flex flex-col h-screen items-center justify-center text-center p-8 bg-white overflow-hidden">
      <Confetti />
      <div className="relative animate-bounce-in z-10 flex flex-col items-center">
        <div className="relative mb-6">
          <div className="w-32 h-32 bg-brand-secondary rounded-full flex items-center justify-center">
            <div className="w-24 h-24 bg-brand-primary rounded-full flex items-center justify-center">
              <StarIcon className="w-16 h-16 text-brand-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold mb-2">Lesson Complete!</h1>
        <p className="text-sm text-neutral-text_muted uppercase tracking-widest mb-4">Total XP</p>
        <div className="flex items-center justify-center mb-12">
          <p className="text-7xl font-extrabold text-neutral-text">{xp}</p>
          <StarIcon className="w-10 h-10 text-yellow-400 ml-2" />
        </div>
      </div>
      
      <div className="absolute bottom-8 left-8 right-8 z-10">
        <Button onClick={onContinue}>
          Continue
        </Button>
      </div>
    </div>
  );
};

export default LessonCompleteScreen;