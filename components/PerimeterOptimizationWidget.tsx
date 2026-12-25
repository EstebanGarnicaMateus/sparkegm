
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PerimeterOptimizationConfig } from '../types';
import Button from './Button';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { StarIcon } from './Icons';

interface PerimeterOptimizationWidgetProps extends PerimeterOptimizationConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface Cell {
  row: number;
  col: number;
}

const isWithinBounds = (r: number, c: number, size: number) => r >= 0 && r < size && c >= 0 && c < size;

const PerimeterOptimizationWidget: React.FC<PerimeterOptimizationWidgetProps> = ({
  gridSize,
  fixedArea,
  minPerimeterTarget,
  scoring,
  hints,
  onCompletion,
}) => {
  const [occupiedCells, setOccupiedCells] = useState<Set<string>>(new Set());
  const [currentArea, setCurrentArea] = useState(0);
  const [currentPerimeter, setCurrentPerimeter] = useState(0);
  const [edgeHighlights, setEdgeHighlights] = useState<Set<string>>(new Set());
  const [numStars, setNumStars] = useState(0);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [lastAddedCell, setLastAddedCell] = useState<string | null>(null);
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

    // Calculate stars
    let stars = 0;
    if (area === fixedArea) { // Only score if area is correct
      for (const scoreRule of scoring) {
        if (perimeter <= scoreRule.perimeterThreshold) {
          stars = Math.max(stars, scoreRule.stars);
        }
      }
    }
    setNumStars(stars);

    onCompletion(area === fixedArea && perimeter === minPerimeterTarget);

  }, [occupiedCells, gridSize, fixedArea, minPerimeterTarget, scoring, onCompletion, calculatePerimeterAndHighlights]);

  const handleCellClick = (row: number, col: number) => {
    const cellId = `${row},${col}`;
    const newOccupiedCells = new Set(occupiedCells);

    if (newOccupiedCells.has(cellId)) {
      newOccupiedCells.delete(cellId);
      setLastAddedCell(null);
    } else {
      if (newOccupiedCells.size < fixedArea) { // Only add if area limit not reached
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

  const handleShowHint = () => {
    setCurrentHintIndex(prev => (prev + 1) % hints.length);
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

  const isAreaCorrect = currentArea === fixedArea;
  const isOptimalPerimeterFound = currentPerimeter === minPerimeterTarget && isAreaCorrect;

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <style>{pulseOnceKeyframes}</style>

      <div className="flex justify-around w-full mb-6 text-center">
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Area</p>
          <span className={`text-4xl font-extrabold ${isAreaCorrect ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentArea} u²
          </span>
          <p className="text-sm text-neutral-text_muted">Target: {fixedArea} u²</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Perimeter</p>
          <span className={`text-4xl font-extrabold ${isOptimalPerimeterFound ? 'text-brand-primary' : (currentArea === fixedArea ? 'text-yellow-400' : 'text-neutral-text')}`}>
            {currentPerimeter} u
          </span>
          <p className="text-sm text-neutral-text_muted">Minimum: {minPerimeterTarget} u</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Stars</p>
          <div className="flex text-yellow-400 text-3xl">
            {Array.from({ length: numStars }).map((_, i) => <StarIcon key={i} className="w-8 h-8" />)}
            {Array.from({ length: 3 - numStars }).map((_, i) => <StarIcon key={i + numStars} className="w-8 h-8 opacity-30" />)}
          </div>
        </div>
      </div>

      <div className="w-full text-center mb-6">
        {currentArea < fixedArea && (
          <p className="text-sm text-blue-500 mt-2">Add {fixedArea - currentArea} square(s) to reach the target area.</p>
        )}
        {currentArea > fixedArea && (
          <p className="text-sm text-red-800 mt-2">Too many squares! Remove {currentArea - fixedArea} to reach the target area.</p>
        )}
        {isAreaCorrect && !isOptimalPerimeterFound && (
          <p className="text-sm text-yellow-400 mt-2">Current perimeter: {currentPerimeter} u. Try to reduce it to earn more stars.</p>
        )}
      </div>

      <div
        className="grid gap-px border border-neutral-border bg-gray-200 rounded-md overflow-hidden mb-6"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
        role="grid"
        aria-label="Grid for building shapes and optimizing perimeter"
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
                ${isOccupied || currentArea < fixedArea ? 'cursor-pointer' : 'cursor-not-allowed'}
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

      {!isOptimalPerimeterFound && (
        <div className="w-full mb-6">
          <Button onClick={handleShowHint} variant="secondary">
            Hint ({currentHintIndex + 1}/{hints.length})
          </Button>
          {hints[currentHintIndex] && (
            <p className="mt-4 p-3 bg-gray-100 text-neutral-text_muted rounded-lg text-sm text-center" dangerouslySetInnerHTML={{ __html: hints[currentHintIndex] }}></p>
          )}
        </div>
      )}

      {isOptimalPerimeterFound && (
        <div className="mt-4 p-4 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Congratulations! You've found the shape to minimize the perimeter ({minPerimeterTarget} u). Click Check to continue!
        </div>
      )}
    </div>
  );
};

export default PerimeterOptimizationWidget;