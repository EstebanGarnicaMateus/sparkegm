
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FixedAreaPerimeterDiscoveryConfig } from '../types';
import Button from './Button';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

interface FixedAreaPerimeterDiscoveryWidgetProps extends FixedAreaPerimeterDiscoveryConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface Cell {
  row: number;
  col: number;
}

interface SavedShape {
  id: string;
  cells: Set<string>;
  perimeter: number;
  area: number;
  description?: string;
  key: string; // Unique key for comparison
}

// Utility function to convert Set<string> to sorted array of strings for comparison
const cellsToKey = (cells: Set<string>): string => {
  return Array.from(cells).sort((a, b) => a.localeCompare(b)).join(';');
};

// Utility to check if a cell is within grid boundaries
const isWithinBounds = (r: number, c: number, size: number) => r >= 0 && r < size && c >= 0 && c < size;

const FixedAreaPerimeterDiscoveryWidget: React.FC<FixedAreaPerimeterDiscoveryWidgetProps> = ({
  gridSize,
  targetArea,
  targetPerimeter,
  numSolutions,
  solutionShapes, // Predefined solutions for hints
  onCompletion,
}) => {
  const [occupiedCells, setOccupiedCells] = useState<Set<string>>(new Set());
  const [currentArea, setCurrentArea] = useState(0);
  const [currentPerimeter, setCurrentPerimeter] = useState(0);
  const [edgeHighlights, setEdgeHighlights] = useState<Set<string>>(new Set());
  const [savedShapes, setSavedShapes] = useState<SavedShape[]>([]);
  const [lastAddedCell, setLastAddedCell] = useState<string | null>(null);
  const [hintIndex, setHintIndex] = useState(0); // To cycle through solution shapes for hints
  const animationTimerRef = useRef<number | null>(null);
  // Ref for the sparkle animation node

  const calculatePerimeterAndHighlights = useCallback((cells: Set<string>, currentGridSize: number) => {
    let perimeter = 0;
    const newEdgeHighlights = new Set<string>();

    cells.forEach(cellId => {
      const [r, c] = cellId.split(',').map(Number);
      const neighbors = [
        { r: r - 1, c: c, edge: 'top' }, { r: r + 1, c: c, edge: 'bottom' },
        { r: r, c: c - 1, edge: 'left' }, { r: r, c: c + 1, edge: 'right' },
      ];

      neighbors.forEach(neighbor => {
        const neighborId = `${neighbor.r},${neighbor.c}`;
        if (isWithinBounds(neighbor.r, neighbor.c, currentGridSize) && !cells.has(neighborId)) {
          perimeter++;
          let edgeId;
          if (neighbor.edge === 'right') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'left') edgeId = `${neighborId}-right`;
          else if (neighbor.edge === 'bottom') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'top') edgeId = `${neighborId}-bottom`;
          if (edgeId) newEdgeHighlights.add(edgeId);
        } else if (!isWithinBounds(neighbor.r, neighbor.c, currentGridSize)) {
            perimeter++;
            let edgeId;
            if (neighbor.edge === 'right') edgeId = `${cellId}-right`;
            else if (neighbor.edge === 'left') edgeId = `${cellId}-left`;
            else if (neighbor.edge === 'bottom') edgeId = `${cellId}-bottom`;
            else if (neighbor.edge === 'top') edgeId = `${cellId}-top`;
            if (edgeId) newEdgeHighlights.add(edgeId);
        }
      });
    });
    return { perimeter, highlights: newEdgeHighlights };
  }, []);

  useEffect(() => {
    const area = occupiedCells.size;
    setCurrentArea(area);

    const { perimeter, highlights } = calculatePerimeterAndHighlights(occupiedCells, gridSize);
    setCurrentPerimeter(perimeter);
    setEdgeHighlights(highlights);

    const uniqueKeys = new Set(savedShapes.map(s => s.key));
    onCompletion(uniqueKeys.size >= numSolutions);

  }, [occupiedCells, savedShapes, gridSize, numSolutions, onCompletion, calculatePerimeterAndHighlights]);

  const handleCellClick = (row: number, col: number) => {
    const cellId = `${row},${col}`;
    const newOccupiedCells = new Set(occupiedCells);

    if (newOccupiedCells.has(cellId)) {
      newOccupiedCells.delete(cellId);
      setLastAddedCell(null);
    } else {
      newOccupiedCells.add(cellId);
      setLastAddedCell(cellId);
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
      animationTimerRef.current = window.setTimeout(() => {
        setLastAddedCell(null);
      }, 800);
    }
    setOccupiedCells(newOccupiedCells);
  };

  const handleSaveShape = () => {
    if (currentArea !== targetArea || currentPerimeter !== targetPerimeter) {
      alert('The shape does not meet the target area and/or perimeter!'); // Basic feedback
      return;
    }

    const currentCellsKey = cellsToKey(occupiedCells);
    const isDuplicateShape = savedShapes.some(s => s.key === currentCellsKey);
    if (isDuplicateShape) {
      alert('This shape has already been saved!');
      return;
    }

    const newSavedShape: SavedShape = {
      id: `shape-${savedShapes.length + 1}`,
      cells: new Set(occupiedCells),
      perimeter: currentPerimeter,
      area: currentArea,
      key: currentCellsKey,
    };
    setSavedShapes([...savedShapes, newSavedShape]);
    setOccupiedCells(new Set()); // Clear grid for next shape
  };

  const handleAutoTry = () => {
    if (solutionShapes.length === 0) return;

    // Cycle through solution shapes
    const nextShapeIndex = hintIndex % solutionShapes.length;
    const shapeToLoad = solutionShapes[nextShapeIndex];
    
    const newCells = new Set<string>();
    shapeToLoad.cells.forEach(cell => newCells.add(`${cell.row},${cell.col}`));
    setOccupiedCells(newCells);
    setHintIndex(prev => prev + 1); // Move to the next hint for next time
  };

  const cellStyle = (row: number, col: number, isOccupied: boolean, isMiniature: boolean = false) => {
    const cellId = `${row},${col}`;
    const highlightClasses: string[] = [];

    if (!isMiniature) {
      if (edgeHighlights.has(`${cellId}-top`)) highlightClasses.push('border-t-2 border-blue-500');
      if (edgeHighlights.has(`${cellId}-bottom`)) highlightClasses.push('border-b-2 border-blue-500');
      if (edgeHighlights.has(`${cellId}-left`)) highlightClasses.push('border-l-2 border-blue-500');
      if (edgeHighlights.has(`${cellId}-right`)) highlightClasses.push('border-r-2 border-blue-500');
    }

    const baseClasses = isMiniature ? 'w-2 h-2' : 'w-8 h-8 md:w-10 md:h-10';
    const bgClasses = isOccupied ? 'bg-orange-500' : 'bg-gray-100';
    const hoverClasses = !isMiniature ? 'hover:bg-green-50 cursor-pointer' : '';
    const animationClass = !isMiniature && lastAddedCell === cellId ? 'animate-pulse_once' : '';
    
    return `
      ${baseClasses} border border-neutral-border relative
      ${bgClasses}
      ${hoverClasses}
      ${animationClass}
      ${highlightClasses.join(' ')}
    `;
  };

  const pulseOnceKeyframes = `
    @keyframes pulse_once {
      0% { transform: scale(1); background-color: #DCEDC8; } /* brand-secondary */
      50% { transform: scale(1.05); background-color: #4CAF50; } /* brand-primary */
      100% { transform: scale(1); background-color: #4CAF50; } /* brand-primary */
    }
  `;

  const uniqueSolutionsFound = new Set(savedShapes.map(s => s.key)).size;
  const isGoalReached = uniqueSolutionsFound >= numSolutions;

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <style>{pulseOnceKeyframes}</style>

      <div className="flex justify-around w-full mb-6 text-center">
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Current Area</p>
          <span className={`text-4xl font-extrabold ${currentArea === targetArea ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentArea} u²
          </span>
          <p className="text-sm text-neutral-text_muted">Target: {targetArea} u²</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Current Perimeter</p>
          <span className={`text-4xl font-extrabold ${currentPerimeter === targetPerimeter ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentPerimeter} u
          </span>
          <p className="text-sm text-neutral-text_muted">Target: {targetPerimeter} u</p>
        </div>
      </div>

      <div className="w-full text-center mb-6">
        <p className="text-lg font-semibold text-neutral-text">
          Unique solutions found: 
          <span className={`ml-2 text-2xl font-bold ${uniqueSolutionsFound >= numSolutions ? 'text-brand-primary' : 'text-yellow-400'}`}>
            {uniqueSolutionsFound} / {numSolutions}
          </span>
        </p>
        {currentArea !== targetArea && (
            <p className="text-sm text-yellow-400 mt-2">Area is {currentArea}, target is {targetArea}. Adjust squares.</p>
        )}
         {currentPerimeter !== targetPerimeter && (
            <p className="text-sm text-yellow-400 mt-2">Perimeter is {currentPerimeter}, target is {targetPerimeter}. Adjust shape.</p>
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
                      <div ref={useRef(null)} className="absolute inset-0 flex items-center justify-center">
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

      <div className="flex space-x-4 mb-8 w-full">
        <Button
          onClick={handleSaveShape}
          disabled={currentArea !== targetArea || currentPerimeter !== targetPerimeter}
          className="flex-1"
        >
          Save Shape
        </Button>
        <Button onClick={handleAutoTry} variant="secondary" className="flex-1">
          Auto-Load Hint ({hintIndex % solutionShapes.length + 1}/{solutionShapes.length})
        </Button>
      </div>

      {savedShapes.length > 0 && (
        <div className="w-full">
          <h3 className="font-bold text-lg text-neutral-text mb-4 text-center">Saved Solutions:</h3>
          <div className="grid grid-cols-2 gap-4">
            {savedShapes.map((shape, idx) => (
              <div key={shape.id} className="p-3 bg-white rounded-lg border border-neutral-border shadow-sm text-center flex flex-col items-center">
                <div
                  className="grid gap-px bg-gray-200 border border-neutral-border rounded-sm overflow-hidden mb-2"
                  style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)`, width: `${gridSize * 10}px`, height: `${gridSize * 10}px` }}
                >
                  {Array.from({ length: gridSize * gridSize }).map((_, index) => {
                    const row = Math.floor(index / gridSize);
                    const col = index % gridSize;
                    const cellId = `${row},${col}`;
                    const isOccupiedMini = shape.cells.has(cellId);
                    return (
                      <div
                        key={cellId}
                        className={`${cellStyle(row, col, isOccupiedMini, true)}`}
                      />
                    );
                  })}
                </div>
                <p className="text-sm font-semibold text-neutral-text">A: {shape.area} u², P: {shape.perimeter} u</p>
                {shape.description && <p className="text-xs text-neutral-text_muted">{shape.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {isGoalReached && (
        <div className="mt-8 p-4 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Congratulations! You've found all {numSolutions} unique solutions. Click Check to continue.
        </div>
      )}
      {!isGoalReached && (
        <p className="text-sm text-neutral-text_muted mt-4 text-center">
          Click on the squares to build your figure, then save it if it matches the target area and perimeter.
        </p>
      )}
    </div>
  );
};

export default FixedAreaPerimeterDiscoveryWidget;