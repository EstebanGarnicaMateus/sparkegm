
import React, { useState } from 'react';
import { SliderInputConfig } from '../types';

interface SliderInputWidgetProps extends SliderInputConfig {
  onUpdateNumericInput: (value: string) => void;
  numericInput: string;
}

const SliderInputWidget: React.FC<SliderInputWidgetProps> = ({
  ratio,
  sliderMax,
  promptInput,
  outputEmoji,
  onUpdateNumericInput,
  numericInput,
}) => {
  const [sliderValue, setSliderValue] = useState(promptInput); // Initialize slider to the prompt value
  const [animating, setAnimating] = useState(false);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setSliderValue(val);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 500);
  };

  const outputGlassesCount = sliderValue * ratio;

  return (
    <div className="flex flex-col items-center bg-neutral-background_alt p-8 rounded-card border-2 border-dashed border-neutral-border w-full max-w-md mx-auto">
      {/* Input (Oranges) - Controlled by Slider */}
      <div className="flex space-x-2 mb-4 h-12 items-center">
        {Array.from({ length: sliderValue }).map((_, i) => (
          <div 
            key={i}
            onClick={() => {}} // Dummy onClick to prevent linting warning for non-interactive elements
            className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold shadow-md"
          >
            🍊
          </div>
        ))}
      </div>

      {/* The Machine */}
      <div className={`w-32 h-32 bg-brand-primary rounded-xl flex items-center justify-center relative mb-4 border-4 border-blue-500 shadow-xl ${animating ? 'animate-pulse scale-105' : ''}`}>
        <div className="absolute -left-4 w-4 h-12 bg-gray-700 rounded-l-lg"></div>
        <div className="absolute -right-4 w-4 h-12 bg-gray-700 rounded-r-lg"></div>
        <span className="text-white font-mono text-2xl">×{ratio}</span>
      </div>

      {/* Output (Glasses) */}
      <div className="flex flex-wrap justify-center gap-2 mb-6 min-h-[60px]">
        {Array.from({ length: outputGlassesCount }).map((_, i) => (
          <div 
            key={i}
            className="w-6 h-8 bg-blue-500 border-2 border-blue-500 rounded-b-lg flex items-center justify-center text-[10px] animate-bounce-in"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {outputEmoji}
          </div>
        ))}
      </div>

      {/* Slider */}
      <div className="w-full px-4 mb-8">
        <input 
          type="range" 
          min="0" // Allow 0 to show zero output
          max={sliderMax} 
          value={sliderValue} 
          onChange={handleSliderChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          aria-label="Number of oranges"
        />
        <div className="flex justify-between mt-2 text-xs text-neutral-text_muted font-bold uppercase tracking-wider">
          <span>0 Oranges</span>
          <span>{sliderMax} Oranges</span>
        </div>
      </div>

      {/* Numeric Input */}
      <div className="w-full text-center p-4 bg-white rounded-lg border border-neutral-border shadow-md">
        <p className="text-lg text-neutral-text_muted mb-3 font-semibold">
          If you put <span className="text-brand-primary font-extrabold">{promptInput}</span> oranges, how many {outputEmoji} do you get?
        </p>
        <input 
          type="number" 
          value={numericInput}
          onChange={(e) => onUpdateNumericInput(e.target.value)}
          className="mt-2 text-4xl font-bold text-center w-32 border-b-4 border-blue-500 focus:outline-none bg-transparent"
          placeholder="?"
          aria-label={`Enter the amount of ${outputEmoji} for ${promptInput} oranges`}
        />
      </div>
    </div>
  );
};

export default SliderInputWidget;