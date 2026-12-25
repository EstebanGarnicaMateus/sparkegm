
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PerimeterAreaOptimizationConfig } from '../types';
import Button from './Button';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

interface PerimeterAreaOptimizationWidgetProps extends PerimeterAreaOptimizationConfig {
  onCompletion: (isComplete: boolean) => void;
  explanation?: string; // To potentially use the dynamic explanation from step
}

interface Cell {
  row: number;
  col: number;
}

const PerimeterAreaOptimizationWidget: React.FC<PerimeterAreaOptimizationWidgetProps> = ({
  gridSize,
  fixedPerimeter,
  initialSquaresToPlace, // Keep this prop for initial setup
  areaChallenges,
  optimalArea,
  onCompletion,
  explanation,
}) => {
  const [occupiedCells, setOccupiedCells] = useState<Set<string>>(new Set());
  const [currentArea, setCurrentArea] = useState(0);
  const [currentPerimeter, setCurrentPerimeter] = useState(0);
  const [edgeHighlights, setEdgeHighlights] = useState<Set<string>>(new Set());
  const [squaresRemaining, setSquaresRemaining] = useState(initialSquaresToPlace); // Initialize with prop
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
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

    // Initial check for optimal discovery, as it might be achieved immediately
    const isOptimalAchieved = occupiedCells.size === optimalArea && perimeter === fixedPerimeter;
    if (isOptimalAchieved && currentChallengeIndex === areaChallenges.length - 1) {
      onCompletion(true); // Signal completion if the optimal area is found
    } else {
      onCompletion(false);
    }

  }, [occupiedCells, fixedPerimeter, optimalArea, areaChallenges, currentChallengeIndex, onCompletion, calculatePerimeterAndHighlights]);

  const handleCellClick = (row: number, col: number) => {
    const cellId = `${row},${col}`;
    const newOccupiedCells = new Set(occupiedCells);
    
    // Determine the max squares allowed based on the *current* challenge's target area
    // This is a subtle but important correction: squaresRemaining should probably reflect initialSquaresToPlace if the goal is to *start* with that many.
    // However, if the goal is to build up to a fixedArea, then the limit is fixedArea, not squaresRemaining.
    // The current logic of `squaresRemaining` counts squares that the user can *still place*.
    // Let's assume `initialSquaresToPlace` represents the total squares allowed for the entire challenge.
    // For this widget, a more direct interpretation is that the user can add/remove squares freely, but the `fixedArea` is the target they need to hit.
    // The existing `squaresRemaining` logic implicitly assumes `initialSquaresToPlace` is a budget.

    // If the intent is for `fixedArea` to be the maximum area, then:
    // FIX: Corrected typo from `newOccupowedCells` to `newOccupiedCells`.
    const isAdding = !newOccupiedCells.has(cellId);
    if (isAdding && newOccupiedCells.size >= initialSquaresToPlace) { // Use initialSquaresToPlace as the current total allowed to be placed.
        // User cannot add more squares than the initial allocation.
        return;
    }
    
    if (newOccupiedCells.has(cellId)) {
      // Cell is occupied, remove it
      newOccupiedCells.delete(cellId);
      // newSquaresRemaining++; // No longer needed if `initialSquaresToPlace` is total allocated.
      setLastAddedCell(null);
    } else {
      // Cell is empty, add it if squares are available
      // The old logic was if (newSquaresRemaining > 0). This needs to change.
      // Now, the user can place up to initialSquaresToPlace squares.
      // If the goal is a specific area, they can add or remove freely until that area is met.
      newOccupiedCells.add(cellId);
      // newSquaresRemaining--; // No longer needed
      setLastAddedCell(cellId);
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
      animationTimerRef.current = window.setTimeout(() => {
        setLastAddedCell(null);
      }, 800);
    }
    setOccupiedCells(newOccupiedCells);
    // setSquaresRemaining(newSquaresToPlace); // This state will become less relevant if fixedArea is the ultimate limit
  };

  const handleNextChallenge = () => {
    if (currentChallengeIndex < areaChallenges.length - 1) {
      setCurrentChallengeIndex(prev => prev + 1);
      setOccupiedCells(new Set()); // Reset grid for next challenge
      setSquaresRemaining(initialSquaresToPlace); // Reset squares available for the next challenge
    } else {
      // This is the last challenge (optimal area), so completion is handled by useEffect
      // No explicit action needed here other than perhaps a final visual confirmation
    }
  };

  const currentChallengeTargetArea = areaChallenges[currentChallengeIndex]; // Use the target area for the current challenge
  const isCurrentChallengeMet = currentPerimeter === fixedPerimeter && currentArea === currentChallengeTargetArea;
  const isOptimalAchieved = currentArea === optimalArea && currentPerimeter === fixedPerimeter;
  const isFinalChallenge = currentChallengeIndex === areaChallenges.length - 1;

  const cellStyle = (row: number, col: number) => {
    const isOccupied = occupiedCells.has(`${row},${col}`);
    const cellId = `${row},${col}`;
    const highlightClasses: string[] = [];

    if (edgeHighlights.has(`${cellId}-top`)) highlightClasses.push('border-t-2 border-blue-500');
    if (edgeHighlights.has(`${cellId}-bottom`)) highlightClasses.push('border-b-2 border-blue-500');
    if (edgeHighlights.has(`${cellId}-left`)) highlightClasses.push('border-l-2 border-blue-500');
    if (edgeHighlights.has(`${cellId}-right`)) highlightClasses.push('border-r-2 border-blue-500');

    return `
      w-8 h-8 border border-neutral-border relative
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

  const isButtonDisabled = () => {
    // Button is disabled if:
    // 1. Perimeter exceeds the limit
    // 2. The current challenge has not been met (unless the optimum has already been reached and it is the last challenge)
    // 3. The optimal state has already been reached (to avoid redundant "Check" clicks)
    if (currentPerimeter > fixedPerimeter) return true;
    if (!isCurrentChallengeMet && !isOptimalAchieved) return true;
    // If it's the optimal area and already completed, keep button disabled or change its text
    if (isOptimalAchieved && isFinalChallenge) return true; // Parent will handle completion
    return false;
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <style>{pulseOnceKeyframes}</style>

      <div className="flex justify-around w-full mb-6 text-center">
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Current Area</p>
          <span className={`text-4xl font-extrabold ${currentArea === currentChallengeTargetArea ? 'text-brand-primary' : 'text-neutral-text'}`}>
            {currentArea} u²
          </span>
          <p className="text-sm text-neutral-text_muted">Target: {currentChallengeTargetArea} u²</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-bold text-neutral-text">Perimeter</p>
          <span className={`text-4xl font-extrabold ${currentPerimeter === fixedPerimeter ? 'text-brand-primary' : currentPerimeter > fixedPerimeter ? 'text-red-800' : 'text-neutral-text'}`}>
            {currentPerimeter} u
          </span>
          <p className="text-sm text-neutral-text_muted">Fixed: {fixedPerimeter} u</p>
        </div>
      </div>

      <div className="w-full text-center mb-6">
        <p className="text-lg font-semibold text-neutral-text">Squares available:
          {/* Now, this should probably reflect `initialSquaresToPlace` as the total available squares,
              not a dynamic count, as the user can add/remove up to the total area.
              If the challenge implies a fixed number of squares they can place from the start.
              Let's re-interpret `squaresRemaining` to mean "how many more squares can be placed to reach the current challenge's target area".
              Or, if `initialSquaresToPlace` is a fixed *budget*, it makes sense.
              Given `initialSquaresToPlace: 15` and `fixedArea: 15` (from `optimalArea`), it likely means the user has 15 squares total.
              So `squaresRemaining` here is more about `initialSquaresToPlace - occupiedCells.size`
          */}
          <span className={`ml-2 text-2xl font-bold ${occupiedCells.size === initialSquaresToPlace ? 'text-brand-primary' : 'text-yellow-400'}`}>
            {initialSquaresToPlace - occupiedCells.size} {/* Display how many more squares they can place to reach the budget */}
          </span>
          {/* Clarify the text: "You have {initialSquaresToPlace} squares to form your figure." */}
        </p>
        {currentPerimeter > fixedPerimeter && (
          <p className="text-sm text-red-800 mt-2">Perimeter exceeds the limit of {fixedPerimeter} u!</p>
        )}
        {!isOptimalAchieved && currentPerimeter <= fixedPerimeter && (
          <p className="text-sm text-blue-500 mt-2">
            Current challenge: With Perimeter = {fixedPerimeter} u, can you achieve an Area = {currentChallengeTargetArea} u²?
          </p>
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
                ${cellStyle(row, col)}
                ${(isOccupied || occupiedCells.size < initialSquaresToPlace) ? 'cursor-pointer' : 'cursor-not-allowed'}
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

      {isOptimalAchieved && isFinalChallenge && (
        <div className="mt-4 p-4 bg-green-50 rounded-lg text-green-800 font-bold text-center text-md animate-bounce-in">
          Mathematical optimum! You have found the shape to maximize the area.
        </div>
      )}

      {/* Button for advancing challenges, or triggering completion */}
      {!isFinalChallenge && isCurrentChallengeMet && (
        <Button onClick={handleNextChallenge} disabled={isButtonDisabled()} className="mt-6">
          Next Challenge
        </Button>
      )}
      {isFinalChallenge && isOptimalAchieved && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg text-green-800 font-bold text-center text-sm">
          You have reached the final goal! Click Check to complete the lesson.
        </div>
      )}
      {!isOptimalAchieved && !isFinalChallenge && !isCurrentChallengeMet && (
        <p className="text-sm text-neutral-text_muted mt-4 text-center">Build your figure to meet the challenge.</p>
      )}
    </div>
  );
};

export default PerimeterAreaOptimizationWidget;