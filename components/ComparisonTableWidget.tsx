
import React, { useState } from 'react';
import { StarIcon } from './Icons';

interface ComparisonTableWidgetProps {
  machineA: number; // Ratio for machine A (e.g., 2 glasses/orange)
  machineB: number; // Ratio for machine B (e.g., 5 glasses/lemon)
  onSelect: (selection: 'A' | 'B' | null) => void;
  currentSelection: 'A' | 'B' | null;
}

const ComparisonTableWidget: React.FC<ComparisonTableWidgetProps> = ({ machineA, machineB, onSelect, currentSelection }) => {

  const renderMachineCard = (id: 'A' | 'B', ratio: number, inputEmoji: string, outputEmoji: string) => (
    <div 
      className={`p-5 rounded-card border-2 flex flex-col items-center justify-center transition-all duration-200 
        ${currentSelection === id ? 'border-brand-primary bg-brand-secondary' : 'border-neutral-border bg-white hover:border-brand-primary'}`}
      onClick={() => onSelect(id)}
    >
      <h3 className="font-bold text-lg text-neutral-text mb-2">Machine {id}</h3>
      <div className="flex items-center text-4xl mb-3">
        <span>1 {inputEmoji}</span>
        <span className="mx-2 text-neutral-text_muted text-2xl">→</span>
        <span>{ratio} {outputEmoji}</span>
      </div>
      <p className="text-sm text-neutral-text_muted">Yields {ratio} glasses per unit</p>
    </div>
  );

  return (
    <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0 w-full max-w-lg mx-auto">
      {renderMachineCard('A', machineA, '🍊', '🥤')}
      {renderMachineCard('B', machineB, '🍋', '🥤')}
    </div>
  );
};

export default ComparisonTableWidget;