
import React, { useState, useEffect } from 'react';

interface MachineWidgetProps {
  type: 'discovery' | 'slider';
  ratio: number;
  initialItems?: number;
  max?: number;
  onUpdate?: (val: number) => void;
  onCompletion?: () => void; // New prop for discovery completion
}

const MachineWidget: React.FC<MachineWidgetProps> = ({ type, ratio, initialItems = 3, max = 10, onUpdate, onCompletion }) => {
  const [items, setItems] = useState(type === 'discovery' ? initialItems : 1);
  const [clickedItems, setClickedItems] = useState<number[]>([]);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    // For discovery mode, check if all items have been clicked
    if (type === 'discovery' && clickedItems.length === initialItems && onCompletion) {
      onCompletion();
    }
  }, [clickedItems, initialItems, type, onCompletion]);

  const handleItemClick = (id: number) => {
    if (!clickedItems.includes(id)) {
      setClickedItems([...clickedItems, id]);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setItems(val);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 500);
    if (onUpdate) onUpdate(val);
  };

  const outputGlassesCount = type === 'discovery' ? clickedItems.length * ratio : items * ratio;

  return (
    <div className="flex flex-col items-center bg-neutral-background_alt p-8 rounded-card border-2 border-dashed border-neutral-border w-full max-w-md mx-auto">
      {/* Input (Oranges) */}
      <div className="flex space-x-2 mb-4 h-12 items-center">
        {Array.from({ length: items }).map((_, i) => (
          <div 
            key={i}
            onClick={() => type === 'discovery' && handleItemClick(i)}
            className={`w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold cursor-pointer transform transition-all hover:scale-110 active:scale-95 shadow-md ${clickedItems.includes(i) ? 'opacity-50 grayscale' : ''}`}
          >
            {type === 'discovery' && clickedItems.includes(i) && (
              <span className="absolute -top-8 text-blue-500 animate-bounce font-extrabold">x{ratio}</span>
            )}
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
            🥤
            {type === 'slider' && i % ratio === ratio - 1 && (
              <span className="absolute -bottom-6 text-[10px] font-bold text-blue-800">{(i + 1)}</span>
            )}
          </div>
        ))}
      </div>

      {/* Controls */}
      {type === 'slider' && (
        <div className="w-full px-4">
          <input 
            type="range" 
            min="1" 
            max={max} 
            value={items} 
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
          <div className="flex justify-between mt-2 text-xs text-neutral-text_muted font-bold uppercase tracking-wider">
            <span>1 Orange</span>
            <span>{max} Oranges</span>
          </div>
        </div>
      )}

      {type === 'discovery' && clickedItems.length === initialItems && (
        <div className="mt-4 p-3 bg-brand-secondary rounded-lg text-brand-primary font-bold text-sm animate-bounce-in">
          Ratio identified: 1 🍊 = {ratio} 🥤!
        </div>
      )}
    </div>
  );
};

export default MachineWidget;