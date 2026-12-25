
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GridAreaPerimeterHolesConfig } from '../types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

interface GridAreaPerimeterHolesWidgetProps extends GridAreaPerimeterHolesConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface Cell {
  row: number;
  col: number;
}

// Utility to check if a cell is within grid boundaries
const isWithinBounds = (r: number, c: number, size: number) => r >= 0 && r < size && c >= 0 && c < size;

// Flood fill to detect holes
const hasHoles = (occupied: Set<string>, gridSize: number): number => {
  const allCells = new Set<string>();
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      allCells.add(`${r},${c}`);
    }
  }

  const emptyCells = new Set<string>();
  allCells.forEach(cellId => {
    if (!occupied.has(cellId)) {
      emptyCells.add(cellId);
    }
  });

  if (emptyCells.size === 0) return 0; // No empty cells, no holes

  const visited = new Set<string>();
  let numHoles = 0;

  emptyCells.forEach(startCellId => {
    if (visited.has(startCellId)) return;

    let canReachBoundary = false;
    const queue: string[] = [startCellId];
    const currentFloodFillCells = new Set<string>();
    currentFloodFillCells.add(startCellId);
    visited.add(startCellId);

    while (queue.length > 0) {
      const cellId = queue.shift()!;
      const [r, c] = cellId.split(',').map(Number);

      if (r === 0 || r === gridSize - 1 || c === 0 || c === gridSize - 1) {
        canReachBoundary = true;
      }

      const neighbors = [
        { r: r - 1, c: c }, { r: r + 1, c: c }, { r: r, c: c - 1 }, { r: r, c: c + 1 },
      ];

      neighbors.forEach(n => {
        if (isWithinBounds(n.r, n.c, gridSize)) {
          const neighborId = `${n.r},${n.c}`;
          if (!occupied.has(neighborId) && !visited.has(neighborId)) {
            visited.add(neighborId);
            currentFloodFillCells.add(neighborId);
            queue.push(neighborId);
          }
        }
      });
    }

    if (!canReachBoundary) {
      numHoles++;
    }
  });

  return numHoles;
};


const GridAreaPerimeterHolesWidget: React.FC<GridAreaPerimeterHolesWidgetProps> = ({
  gridSize,
  initialSquares,
  targetArea,
  targetPerimeter,
  minHolesRequired,
  onCompletion,
}) => {
  const [occupiedCells, setOccupiedCells] = useState<Set<string>>(new Set());
  const [squaresToPlace, setSquaresToPlace] = useState(initialSquares);
  const [currentArea, setCurrentArea] = useState(0);
  const [currentPerimeter, setCurrentPerimeter] = useState(0);
  const [edgeHighlights, setEdgeHighlights] = useState<Set<string>>(new Set());
  const [lastAddedCell, setLastAddedCell] = useState<string | null>(null);
  const [numHoles, setNumHoles] = useState(0);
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
        // Check if neighbor is within bounds AND not occupied
        if (isWithinBounds(neighbor.r, neighbor.c, currentGridSize) && !cells.has(neighborId)) {
          perimeter++;
          let edgeId; // Normalize edge IDs for highlighting
          if (neighbor.edge === 'right') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'left') edgeId = `${neighborId}-right`; // Normalize to 'right' edge of left cell
          else if (neighbor.edge === 'bottom') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'top') edgeId = `${neighborId}-bottom`; // Normalize to 'bottom' edge of top cell
          if (edgeId) newEdgeHighlights.add(edgeId);
        } else if (!isWithinBounds(neighbor.r, neighbor.c, currentGridSize)) {
            // If neighbor is out of bounds, it's an exterior edge
            perimeter++;
            let edgeId; // Normalize edge IDs for highlighting
            // For out-of-bounds, the edge ID depends on the current cell and the boundary it's touching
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

    const holes = hasHoles(occupiedCells, gridSize);
    setNumHoles(holes);

    // Check for completion
    const complete = area === targetArea && perimeter === targetPerimeter && holes >= minHolesRequired;
    onCompletion(complete);

  }, [occupiedCells, targetArea, targetPerimeter, minHolesRequired, gridSize, onCompletion, calculatePerimeterAndHighlights]);

  const handleCellClick = (row: number, col: number) => {
    const cellId = `${row},${col}`;
    const newOccupiedCells = new Set(occupiedCells);
    let newSquaresToPlace = squaresToPlace;

    if (occupiedCells.has(cellId)) {
      newOccupiedCells.delete(cellId);
      newSquaresToPlace++;
      setLastAddedCell(null);
    } else {
      if (squaresToPlace > 0) {
        newOccupiedCells.add(cellId);
        newSquaresToPlace--;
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
    setSquaresToPlace(newSquaresToPlace);
  };
  
  const cellStyle = (row: number, col: number) => {
    const isOccupied = occupiedCells.has(`${row},${col}`);
    const cellId = `${row},${col}`;
    const highlightClasses: string[] = [];

    if (edgeHighlights.has(`${cellId}-top`)) highlightClasses.push('border-t-2 border-blue-500');
    if (edgeHighlights.has(`${cellId}-bottom`)) highlightClasses.push('border-b-2 border-blue-500');
    if (edgeHighlights.has(`${cellId}-left`)) highlightClasses.push('border-l-2 border-blue-500');
    if (edgeHighlights.has(`${cellId}-right`)) highlightClasses.push('border-r-2 border-blue-500');

    return `
      w-8 h-8 md:w-10 md:h-10 border border-neutral-border relative
      ${isOccupied ? 'bg-orange-500' : 'bg-gray-100 hover:bg-green-50'}
      ${lastAddedCell === cellId ? 'animate-pulse_once' : ''}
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

  const isGoalReached = currentArea === targetArea && currentPerimeter === targetPerimeter && numHoles >= minHolesRequired;

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <style>{pulseOnceKeyframes}</style>

      <div className="flex justify-around w-full mb-6 text-center">
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Area</p>
          <span className={`text-4xl font-extrabold ${currentArea === targetArea ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentArea} u²
          </span>
          <p className="text-sm text-neutral-text_muted">Target: {targetArea} u²</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Perimeter</p>
          <span className={`text-4xl font-extrabold ${currentPerimeter === targetPerimeter ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentPerimeter} u
          </span>
          <p className="text-sm text-neutral-text_muted">Target: {targetPerimeter} u</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Holes</p>
          <span className={`text-4xl font-extrabold ${numHoles >= minHolesRequired ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {numHoles}
          </span>
          <p className="text-sm text-neutral-text_muted">Minimum: {minHolesRequired}</p>
        </div>
      </div>

      <div className="w-full text-center mb-6">
        <p className="text-lg font-semibold text-neutral-text">Squares remaining: 
          <span className={`ml-2 text-2xl font-bold ${squaresToPlace === 0 ? 'text-brand-primary' : 'text-yellow-400'}`}>
            {squaresToPlace}
          </span>
        </p>
        {squaresToPlace === 0 && currentArea < targetArea && (
          <p className="text-sm text-yellow-400 mt-2">Not enough squares for the target area! Remove some to free them up.</p>
        )}
      </div>

      <div 
        className="grid gap-px border border-neutral-border bg-gray-200 rounded-md overflow-hidden" 
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
        role="grid"
        aria-label="Grid for building shapes with holes"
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
                ${cellStyle(row, col)}
                ${isOccupied || squaresToPlace > 0 ? 'cursor-pointer' : 'cursor-not-allowed'}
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
      {isGoalReached && (
        <div className="mt-8 p-4 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Congratulations! You've reached the goal with holes. Click Check to continue.
        </div>
      )}
      {!isGoalReached && (
        <p className="text-sm text-neutral-text_muted mt-4 text-center">
          Click on the squares to build your figure.
        </p>
      )}
    </div>
  );
};

export default GridAreaPerimeterHolesWidget;