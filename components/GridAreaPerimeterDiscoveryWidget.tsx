
import React, { useState, useEffect, useRef } from 'react';
import { GridAreaPerimeterDiscoveryConfig } from '../types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

interface GridAreaPerimeterDiscoveryWidgetProps extends GridAreaPerimeterDiscoveryConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface Cell {
  row: number;
  col: number;
}

const GridAreaPerimeterDiscoveryWidget: React.FC<GridAreaPerimeterDiscoveryWidgetProps> = ({
  gridSize,
  initialSquares,
  targetArea,
  targetPerimeter,
  onCompletion,
}) => {
  // State for the grid: stores coordinates of occupied cells
  const [occupiedCells, setOccupiedCells] = useState<Set<string>>(new Set());
  const [squaresToPlace, setSquaresToPlace] = useState(initialSquares);
  const [currentArea, setCurrentArea] = useState(0);
  const [currentPerimeter, setCurrentPerimeter] = useState(0);
  const [edgeHighlights, setEdgeHighlights] = useState<Set<string>>(new Set()); // Stores IDs of perimeter edges to highlight
  const [lastAddedCell, setLastAddedCell] = useState<string | null>(null); // For animation
  const animationTimerRef = useRef<number | null>(null);

  // Ref for the sparkle animation node (now local to the conditional render)

  useEffect(() => {
    // Calculate area
    const area = occupiedCells.size;
    setCurrentArea(area);

    // Calculate perimeter
    let perimeter = 0;
    const newEdgeHighlights = new Set<string>(); // Reset highlights

    occupiedCells.forEach(cellId => {
      const [r, c] = cellId.split(',').map(Number);
      const neighbors = [
        { r: r - 1, c: c, edge: 'top' },
        { r: r + 1, c: c, edge: 'bottom' },
        { r: r, c: c - 1, edge: 'left' },
        { r: r, c: c + 1, edge: 'right' },
      ];

      neighbors.forEach(neighbor => {
        const neighborId = `${neighbor.r},${neighbor.c}`;
        if (!occupiedCells.has(neighborId)) {
          perimeter++;
          // Add unique edge ID for highlighting.
          // Example: '2,2-right' for the right edge of cell (2,2)
          // or '2,3-left' for the left edge of cell (2,3) (same physical edge)
          let edgeId;
          if (neighbor.edge === 'right') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'left') edgeId = `${neighborId}-right`; // Normalize to 'right' edge of left cell
          else if (neighbor.edge === 'bottom') edgeId = `${cellId}-${neighbor.edge}`;
          else if (neighbor.edge === 'top') edgeId = `${neighborId}-bottom`; // Normalize to 'bottom' edge of top cell

          if (edgeId) newEdgeHighlights.add(edgeId);
        }
      });
    });
    setCurrentPerimeter(perimeter);
    setEdgeHighlights(newEdgeHighlights);

    // Check for completion
    const complete = area === targetArea && perimeter === targetPerimeter && squaresToPlace === 0;
    onCompletion(complete);

  }, [occupiedCells, targetArea, targetPerimeter, squaresToPlace, onCompletion]);

  const handleCellClick = (row: number, col: number) => {
    const cellId = `${row},${col}`;
    const newOccupiedCells = new Set(occupiedCells);
    let newSquaresToPlace = squaresToPlace;

    if (occupiedCells.has(cellId)) {
      // Cell is already occupied, remove it
      newOccupiedCells.delete(cellId);
      newSquaresToPlace++;
      setLastAddedCell(null); // Clear animation if removing
    } else {
      // Cell is empty, add it if squares are available
      if (squaresToPlace > 0) {
        newOccupiedCells.add(cellId);
        newSquaresToPlace--;
        setLastAddedCell(cellId); // Trigger animation for new cell
        if (animationTimerRef.current) {
          clearTimeout(animationTimerRef.current);
        }
        animationTimerRef.current = window.setTimeout(() => {
          setLastAddedCell(null);
        }, 800); // Animation duration
      }
    }

    setOccupiedCells(newOccupiedCells);
    setSquaresToPlace(newSquaresToPlace);
  };
  
  // Custom CSS for highlighting edges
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

  // Define a custom keyframe for the pulse animation if not already in tailwind config
  const pulseOnceKeyframes = `
    @keyframes pulse_once {
      0% { transform: scale(1); background-color: #DCEDC8; } /* brand-secondary */
      50% { transform: scale(1.05); background-color: #4CAF50; } /* brand-primary */
      100% { transform: scale(1); background-color: #4CAF50; } /* brand-primary */
    }
  `;

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <style>{pulseOnceKeyframes}</style> {/* Inject custom keyframes */}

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
      </div>

      <div className="w-full text-center mb-6">
        <p className="text-lg font-semibold text-neutral-text">Squares remaining: 
          <span className={`ml-2 text-2xl font-bold ${squaresToPlace === 0 ? 'text-brand-primary' : 'text-yellow-400'}`}>
            {squaresToPlace}
          </span>
        </p>
        {squaresToPlace === 0 && occupiedCells.size < targetArea && (
          <p className="text-sm text-yellow-400 mt-2">Not enough squares for the target area! Remove some to free them up.</p>
        )}
      </div>

      <div 
        className="grid gap-px border border-neutral-border bg-gray-200 rounded-md overflow-hidden" 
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
                ${cellStyle(row, col)}
                ${isOccupied ? 'cursor-not-allowed' : 'cursor-pointer'}
                flex items-center justify-center
                relative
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
      <p className="text-sm text-neutral-text_muted mt-4 text-center">Click on the squares to build your figure.</p>
    </div>
  );
};

export default GridAreaPerimeterDiscoveryWidget;