
import React from 'react';
import { Course, Lesson } from '../types';
import { CheckIcon, LockIcon } from './Icons';

interface CourseCardProps {
  item: Course | Lesson;
  isLocked?: boolean;
  isCompleted?: boolean;
  onClick: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ item, isLocked = false, isCompleted = false, onClick }) => {
  const isCourse = 'subject' in item;

  const cardStateClasses = isLocked
    ? 'bg-gray-100 text-neutral-text_muted cursor-not-allowed'
    : 'bg-white hover:border-brand-primary cursor-pointer';

  const statusIndicator = () => {
    if (isCompleted) {
      return (
        <div className="absolute top-3 right-3 bg-brand-primary rounded-full p-1">
          <CheckIcon className="w-4 h-4 text-white" />
        </div>
      );
    }
    if (isLocked) {
      return (
        <div className="absolute top-3 right-3 bg-gray-200 rounded-full p-1">
          <LockIcon className="w-4 h-4 text-neutral-text_muted" />
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className={`relative p-5 rounded-card border-2 border-neutral-border transition-all duration-300 ${cardStateClasses}`}
      onClick={!isLocked ? onClick : undefined}
    >
      <div className="flex items-start space-x-4">
        {/* FIX: Use the 'isCourse' type guard to conditionally render the icon section. This correctly narrows the type of 'item' to 'Course', allowing safe access to 'item.subject' and 'item.icon'. */}
        {isCourse && (
          <div className={`p-3 rounded-component ${item.subject === 'math' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
            <item.icon className="w-8 h-8" />
          </div>
        )}
        <div>
          <h3 className="font-bold text-lg text-neutral-text">{item.title}</h3>
          {isCourse && <p className="text-neutral-text_muted text-sm mt-1">{item.description}</p>}
        </div>
      </div>
      {statusIndicator()}
    </div>
  );
};

export default CourseCard;