
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AreaPerimeterVariationConfig } from '../types';
import Button from './Button';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

interface AreaPerimeterVariationWidgetProps extends AreaPerimeterVariationConfig {
  onCompletion: (isComplete: boolean) => void;
  explanation?: string; // Add explanation for feedback access
}

interface Cell {
  row: number;
  col: number;
}

interface SavedShape {
  id: string;
  cells: Set<string>;
  perimeter: number;
}

// Utility function to convert Set<string> to sorted array of strings for comparison
const cellsToKey = (cells: Set<string>): string => {
  return Array.from(cells).sort().join(';');
};

const AreaPerimeterVariationWidget: React.FC<AreaPerimeterVariationWidgetProps> = ({
  gridSize,
  fixedArea,
  minPerimetersRequired,
  explanationPerimeters,
  onCompletion,
  explanation, // Receive explanation prop
}) => {
  const [occupiedCells, setOccupiedCells] = useState<Set<string>>(new Set());
  const [currentArea, setCurrentArea] = useState(0);
  const [currentPerimeter, setCurrentPerimeter] = useState(0);
  const [edgeHighlights, setEdgeHighlights] = useState<Set<string>>(new Set());
  const [savedShapes, setSavedShapes] = useState<SavedShape[]>([]);
  const [lastAddedCell, setLastAddedCell] = useState<string | null>(null);
  const animationTimerRef = useRef<number | null>(null);

  // Ref for the sparkle animation node

  // Memoized function for calculating perimeter and highlights
  const calculatePerimeterAndHighlights = useCallback((cells: Set<string>) => {
    let perimeter = 0;
    const highlights = new Set<string>();

    cells.forEach(cellId => {
      const [r, c] = cellId.split(',').map(Number);
      const neighbors = [
        { r: r - 1, c: c, edge: 'top' },
        { r: r + 1, c: c, edge: 'bottom' },
        { r: r, c: c - 1, edge: 'left' },
        { r: r, c: c + 1, edge: 'right' },
      ];

      neighbors.forEach(neighbor => {
        const neighborId = `${neighbor.r},${neighbor.c}`;
        if (!cells.has(neighborId)) {
          perimeter++;
          let edgeId;
          if (neighbor.edge === 'right') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'left') edgeId = `${neighborId}-right`;
          else if (neighbor.edge === 'bottom') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'top') edgeId = `${neighborId}-bottom`;
          if (edgeId) highlights.add(edgeId);
        }
      });
    });
    return { perimeter, highlights };
  }, []);

  useEffect(() => {
    setCurrentArea(occupiedCells.size);
    const { perimeter, highlights } = calculatePerimeterAndHighlights(occupiedCells);
    setCurrentPerimeter(perimeter);
    setEdgeHighlights(highlights);

    // Check for completion
    const uniquePerimeters = new Set(savedShapes.map(s => s.perimeter));
    const isComplete = uniquePerimeters.size >= minPerimetersRequired;
    onCompletion(isComplete);
  }, [occupiedCells, savedShapes, minPerimetersRequired, onCompletion, calculatePerimeterAndHighlights]);

  const handleCellClick = (row: number, col: number) => {
    const cellId = `${row},${col}`;
    const newOccupiedCells = new Set(occupiedCells);

    if (newOccupiedCells.has(cellId)) {
      // Cell is occupied, remove it
      newOccupiedCells.delete(cellId);
      setLastAddedCell(null);
    } else {
      // Cell is empty, add it if current area is less than fixedArea
      if (newOccupiedCells.size < fixedArea) {
        newOccupiedCells.add(cellId);
        setLastAddedCell(cellId);
        if (animationTimerRef.current) {
          clearTimeout(animationTimerRef.current);
        }
        animationTimerRef.current = window.setTimeout(() => {
          setLastAddedCell(null);
        }, 800);
      }
    }
    setOccupiedCells(newOccupiedCells);
  };

  const handleSaveShape = () => {
    if (occupiedCells.size !== fixedArea) return; // Only save if area is correct

    const currentCellsKey = cellsToKey(occupiedCells);
    const isDuplicateShape = savedShapes.some(s => cellsToKey(s.cells) === currentCellsKey);
    if (isDuplicateShape) {
      // Optionally show a message to the user: "This shape is already saved."
      console.warn("Shape is already saved.");
      return;
    }

    const newSavedShape: SavedShape = {
      id: `shape-${savedShapes.length + 1}`,
      cells: new Set(occupiedCells), // Save a copy of the set
      perimeter: currentPerimeter,
    };
    setSavedShapes([...savedShapes, newSavedShape]);
    // Optionally clear the grid for the next shape, or let user modify current
    setOccupiedCells(new Set());
  };

  const cellStyle = (row: number, col: number, isOccupied: boolean, isMiniature: boolean = false) => {
    const cellId = `${row},${col}`;
    const highlightClasses: string[] = [];

    // Only apply highlights to the main grid
    if (!isMiniature) {
      if (edgeHighlights.has(`${cellId}-top`)) highlightClasses.push('border-t-2 border-blue-500');
      if (edgeHighlights.has(`${cellId}-bottom`)) highlightClasses.push('border-b-2 border-blue-500');
      if (edgeHighlights.has(`${cellId}-left`)) highlightClasses.push('border-l-2 border-blue-500');
      if (edgeHighlights.has(`${cellId}-right`)) highlightClasses.push('border-r-2 border-blue-500');
    }


    const baseClasses = isMiniature ? 'w-2 h-2' : 'w-8 h-8 md:w-10 md:h-10';
    const bgClasses = isOccupied ? 'bg-orange-500' : 'bg-gray-100';
    const hoverClasses = !isMiniature && !isOccupied && occupiedCells.size < fixedArea ? 'hover:bg-green-50 cursor-pointer' : '';
    const clickClasses = !isMiniature && isOccupied ? 'cursor-pointer' : ''; // Allow removing occupied
    const animationClass = !isMiniature && lastAddedCell === cellId ? 'animate-pulse_once' : '';
    
    return `
      ${baseClasses} border border-neutral-border relative
      ${bgClasses}
      ${hoverClasses}
      ${clickClasses}
      ${animationClass}
      ${highlightClasses.join(' ')}
    `;
  };

  // Define custom keyframes if not already in tailwind config (from parent component)
  const pulseOnceKeyframes = `
    @keyframes pulse_once {
      0% { transform: scale(1); background-color: #DCEDC8; } /* brand-secondary */
      50% { transform: scale(1.05); background-color: #4CAF50; } /* brand-primary */
      100% { transform: scale(1); background-color: #4CAF50; } /* brand-primary */
    }
  `;

  const uniquePerimetersFound = new Set(savedShapes.map(s => s.perimeter)).size;
  const isGoalReached = uniquePerimetersFound >= minPerimetersRequired;

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <style>{pulseOnceKeyframes}</style>

      <div className="flex justify-around w-full mb-6 text-center">
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Current Area</p>
          <span className={`text-4xl font-extrabold ${currentArea === fixedArea ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentArea} u²
          </span>
          <p className="text-sm text-neutral-text_muted">Fixed: {fixedArea} u²</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Current Perimeter</p>
          <span className="text-4xl font-extrabold text-neutral-text">
            {currentPerimeter} u
          </span>
        </div>
      </div>

      <div className="w-full text-center mb-6">
        <p className="text-lg font-semibold text-neutral-text">
          Different perimeters found: 
          <span className={`ml-2 text-2xl font-bold ${uniquePerimetersFound >= minPerimetersRequired ? 'text-brand-primary' : 'text-yellow-400'}`}>
            {uniquePerimetersFound} / {minPerimetersRequired}
          </span>
        </p>
        {currentArea < fixedArea && (
          <p className="text-sm text-blue-500 mt-2">Add {fixedArea - currentArea} square(s) to reach the target area.</p>
        )}
        {currentArea > fixedArea && (
          <p className="text-sm text-yellow-400 mt-2">Too many squares! Remove {currentArea - fixedArea} to reach the target area.</p>
        )}
      </div>

      <div
        className="grid gap-px border border-neutral-border bg-gray-200 rounded-md overflow-hidden mb-6"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
        role="grid"
        aria-label="Grid for building shapes"
      >
        {Array.from({ length: gridSize * gridSize }).map((_, index) => {
          const row = Math.floor(index / gridSize);
          const col = index % gridSize;
          const cellId = `${row},${col}`;
          const isOccupied = occupiedCells.has(cellId);

          return (
            <div
              key={cellId}
              className={`
                ${cellStyle(row, col, isOccupied)}
                flex items-center justify-center relative
              `}
              onClick={() => handleCellClick(row, col)}
              role="gridcell"
              aria-checked={isOccupied}
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleCellClick(row, col);
                }
              }}
            >
              {isOccupied && (
                <TransitionGroup component={null}>
                  {lastAddedCell === cellId && (
                    <CSSTransition
                      key="sparkle"
                      nodeRef={useRef(null)} // Use a local ref for each transition
                      timeout={500}
                      classNames="sparkle"
                    >
                      <div ref={useRef(null)} className="absolute inset-0 flex items-center justify-center"> {/* Assign ref */}
                         <span className="text-xl animate-sparkle" style={{'--animation-delay': '0s'} as React.CSSProperties}>✨</span>
                      </div>
                    </CSSTransition>
                  )}
                </TransitionGroup>
              )}
            </div>
          );
        })}
      </div>

      <Button
        onClick={handleSaveShape}
        disabled={currentArea !== fixedArea || isGoalReached}
        className="mb-8"
      >
        Save Shape
      </Button>

      {savedShapes.length > 0 && (
        <div className="w-full">
          <h3 className="font-bold text-lg text-neutral-text mb-4 text-center">Saved Shapes:</h3>
          <div className="grid grid-cols-2 gap-4">
            {savedShapes.map((shape, idx) => (
              <div key={shape.id} className="p-3 bg-white rounded-lg border border-neutral-border shadow-sm text-center flex flex-col items-center">
                <div
                  className="grid gap-px bg-gray-200 border border-neutral-border rounded-sm overflow-hidden mb-2"
                  style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)`, width: `${gridSize * 10}px`, height: `${gridSize * 10}px` }} // Miniature size
                >
                  {Array.from({ length: gridSize * gridSize }).map((_, index) => {
                    const row = Math.floor(index / gridSize);
                    const col = index % gridSize;
                    const cellId = `${row},${col}`;
                    const isOccupiedMini = shape.cells.has(cellId);
                    return (
                      <div
                        key={cellId}
                        className={`${cellStyle(row, col, isOccupiedMini, true)}`} // Pass true for isMiniature
                      />
                    );
                  })}
                </div>
                <p className="text-sm font-semibold text-neutral-text">P: {shape.perimeter} u</p>
              </div>
            ))}
          </div>
        </div>
      )}
       {isGoalReached && explanation && (
        <div className="mt-8 p-4 bg-green-50 rounded-lg text-green-800 font-bold text-center text-sm">
          You have reached the goal! Click Check to continue.
        </div>
      )}
    </div>
  );
};

export default AreaPerimeterVariationWidget;