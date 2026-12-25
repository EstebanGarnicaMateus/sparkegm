
import React, { useState } from 'react';
import { LinkedProportionConfig } from '../types';

interface LinkedProportionWidgetProps extends LinkedProportionConfig {
  onUpdateChallengeInput: (value: string) => void;
  challengeInput: string;
}

const LinkedProportionWidget: React.FC<LinkedProportionWidgetProps> = ({
  input1Name,
  input1Emoji,
  input1BaseValue,
  input2Name,
  input2Emoji,
  input2BaseValue,
  outputName,
  outputEmoji,
  outputBaseValue,
  maxBatches,
  challengeQuestion,
  challengeTargetOutput,
  challengeVariable,
  onUpdateChallengeInput,
  challengeInput,
}) => {
  const [batches, setBatches] = useState(1); // Start with 1 batch

  const currentInput1 = batches * input1BaseValue;
  const currentInput2 = batches * input2BaseValue;
  const currentOutput = batches * outputBaseValue;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBatches(parseInt(e.target.value));
    // onInteract(); // Notify parent of interaction, if needed for other purposes
  };

  // Replace placeholders in challenge question
  const formattedChallengeQuestion = challengeQuestion
    .replace('{challengeTargetOutput}', String(challengeTargetOutput))
    .replace('{outputName}', outputName)
    .replace('{challengeVariable}', challengeVariable);

  return (
    <div className="flex flex-col items-center bg-neutral-background_alt p-6 rounded-card border-2 border-dashed border-neutral-border w-full max-w-md mx-auto">
      <div className="w-full mb-6">
        <h3 className="font-bold text-lg text-neutral-text mb-3 text-center">Recipe Batches: {batches}</h3>
        <input
          type="range"
          min="0" // Allow 0 batches for zero production
          max={maxBatches}
          value={batches}
          onChange={handleSliderChange}
          className="w-full h-2 bg-green-100 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          aria-label="Number of batches"
        />
        <div className="flex justify-between mt-2 text-xs text-neutral-text_muted font-bold">
          <span>0 Batches</span>
          <span>{maxBatches} Batches</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full mb-6">
        {/* Input 1 */}
        <div className="p-4 bg-white rounded-lg border border-neutral-border shadow-sm text-center">
          <p className="text-sm text-neutral-text_muted mb-1">{input1Name}</p>
          <span className="text-3xl font-extrabold text-brand-primary">{currentInput1} {input1Emoji}</span>
        </div>

        {/* Input 2 */}
        <div className="p-4 bg-white rounded-lg border border-neutral-border shadow-sm text-center">
          <p className="text-sm text-neutral-text_muted mb-1">{input2Name}</p>
          <span className="text-3xl font-extrabold text-yellow-400">{currentInput2} {input2Emoji}</span>
        </div>
      </div>

      {/* Output */}
      <div className="p-4 bg-white rounded-lg border border-neutral-border shadow-md text-center w-full mb-8">
        <p className="text-xl font-medium text-neutral-text_muted mb-2">Total Production:</p>
        <span className="text-5xl font-extrabold text-brand-primary">{currentOutput} {outputEmoji}</span>
        <p className="text-xs text-neutral-text_muted mt-2">Observe how everything adjusts.</p>
      </div>

      {/* Numeric Challenge Input */}
      <div className="w-full text-center p-4 bg-white rounded-lg border border-neutral-border shadow-md">
        <p className="text-lg text-neutral-text_muted mb-3 font-semibold">
          {formattedChallengeQuestion}
        </p>
        <input 
          type="number" 
          value={challengeInput}
          onChange={(e) => onUpdateChallengeInput(e.target.value)}
          className="mt-2 text-4xl font-bold text-center w-32 border-b-4 border-blue-500 focus:outline-none bg-transparent"
          placeholder="?"
          aria-label={`Enter the amount of ${challengeVariable} for ${challengeTargetOutput} ${outputName}`}
        />
      </div>
    </div>
  );
};

export default LinkedProportionWidget;