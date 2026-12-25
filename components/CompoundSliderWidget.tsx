
import React, { useState, useEffect } from 'react';

interface CompoundSliderWidgetProps {
  input1Name: string;
  input1Emoji: string;
  input1Max: number;
  input1Ratio: number;
  input2Name: string;
  input2Emoji: string;
  input2Max: number;
  input2Ratio: number;
  baseOutput: number;
  outputEmoji: string;
  onInteract: () => void; // Callback to notify parent of interaction
}

const CompoundSliderWidget: React.FC<CompoundSliderWidgetProps> = ({
  input1Name,
  input1Emoji,
  input1Max,
  input1Ratio,
  input2Name,
  input2Emoji,
  input2Max,
  input2Ratio,
  baseOutput,
  outputEmoji,
  onInteract,
}) => {
  const [input1Value, setInput1Value] = useState(3);
  const [input2Value, setInput2Value] = useState(1);
  const [outputValue, setOutputValue] = useState(0); // Initialize to 0

  useEffect(() => {
    let currentOutput = 0;
    // Only calculate output if there's at least one ingredient
    if (input1Value > 0 || input2Value > 0) {
        currentOutput = baseOutput; // Start with the base liquid if ingredients are present
        currentOutput += (input1Value * input1Ratio);
        currentOutput += (input2Value * input2Ratio * 0.5);
        currentOutput += (input1Value * input2Value * 0.2); // Non-linear interaction
    }
    setOutputValue(Math.max(0, Math.round(currentOutput))); // Ensure minimum is 0
  }, [input1Value, input2Value, input1Ratio, input2Ratio, baseOutput]);

  const handleSliderChange = (setter: React.Dispatch<React.SetStateAction<number>>, value: number) => {
    setter(value);
    onInteract(); // Notify parent that interaction occurred
  };

  return (
    <div className="flex flex-col items-center bg-neutral-background_alt p-6 rounded-card border-2 border-dashed border-neutral-border w-full max-w-md mx-auto">
      <div className="w-full mb-6">
        <h3 className="font-bold text-lg text-neutral-text mb-3 text-center">Your Ingredients:</h3>
        
        {/* Input 1 Slider */}
        <div className="mb-4">
          <label className="flex items-center justify-between text-neutral-text_muted text-sm mb-2">
            <span>{input1Emoji} {input1Name}: {input1Value}</span>
            <span className="font-semibold text-neutral-text">x{input1Ratio} per unit</span>
          </label>
          <input
            type="range"
            min="0"
            max={input1Max}
            value={input1Value}
            onChange={(e) => handleSliderChange(setInput1Value, parseInt(e.target.value))}
            className="w-full h-2 bg-green-100 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
        </div>

        {/* Input 2 Slider */}
        <div className="mb-4">
          <label className="flex items-center justify-between text-neutral-text_muted text-sm mb-2">
            <span>{input2Emoji} {input2Name}: {input2Value}</span>
            <span className="font-semibold text-neutral-text">x{input2Ratio} per unit</span>
          </label>
          <input
            type="range"
            min="0"
            max={input2Max}
            value={input2Value}
            onChange={(e) => handleSliderChange(setInput2Value, parseInt(e.target.value))}
            className="w-full h-2 bg-yellow-100 rounded-lg appearance-none cursor-pointer accent-yellow-400"
          />
        </div>
      </div>

      <div className="p-4 bg-white rounded-lg border border-neutral-border shadow-md text-center w-full">
        <p className="text-xl font-medium text-neutral-text_muted mb-2">Total Production:</p>
        <span className="text-5xl font-extrabold text-brand-primary">{outputValue} {outputEmoji}</span>
        <p className="text-xs text-neutral-text_muted mt-2">Observe how changes affect the result.</p>
      </div>
    </div>
  );
};

export default CompoundSliderWidget;