
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ObliqueLineReflectionConfig } from '../types';

interface Point { x: number; y: number; }

const ObliqueLineReflectionWidget: React.FC<ObliqueLineReflectionConfig & { onCompletion: (isComplete: boolean) => void; }> = ({
  gridSize,
  initialPoint,
  line,
  onCompletion,
}) => {
  const [reflectedPos, setReflectedPos] = useState<Point>({ x: initialPoint.x, y: initialPoint.y });
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Mathematical calculation for the correct reflection
  const { x: px, y: py } = initialPoint;
  const { m, c } = line;
  const xCorrect = ((1 - m*m) * px + 2*m*py - 2*m*c) / (m*m + 1);
  const yCorrect = (2*m*px - (1 - m*m) * py + 2*c) / (m*m + 1);
  const correctPos = { x: Math.round(xCorrect), y: Math.round(yCorrect) };

  const isCorrect = reflectedPos.x === correctPos.x && reflectedPos.y === correctPos.y;

  useEffect(() => { onCompletion(isCorrect); }, [isCorrect, onCompletion]);

  const viewBoxSize = gridSize * 2;
  const scale = 20;
  const svgSize = viewBoxSize * scale;
  const origin = { x: svgSize / 2, y: svgSize / 2 };

  const toSvgCoords = useCallback((p: Point): Point => ({ x: origin.x + p.x * scale, y: origin.y - p.y * scale }), [origin, scale]);
  const fromSvgCoords = useCallback((svgP: Point): Point => ({
    x: Math.round((svgP.x - origin.x) / scale),
    y: Math.round((origin.y - svgP.y) / scale),
  }), [origin, scale]);
  
  const getPointerPosition = (e: React.MouseEvent | React.TouchEvent): Point => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const svgPoint = svgRef.current.createSVGPoint();
    if ('touches' in e) {
      svgPoint.x = e.touches[0].clientX;
      svgPoint.y = e.touches[0].clientY;
    } else {
      svgPoint.x = e.clientX;
      svgPoint.y = e.clientY;
    }
    const invertedMatrix = svgRef.current.getScreenCTM()?.inverse();
    return svgPoint.matrixTransform(invertedMatrix);
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragEnd = useCallback((e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); setIsDragging(false); }, []);
  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    setReflectedPos(fromSvgCoords(getPointerPosition(e)));
  }, [isDragging, fromSvgCoords]);

  const renderGrid = () => Array.from({ length: gridSize * 2 + 1 }).map((_, i) => {
    const v = i - gridSize;
    const p = toSvgCoords({ x: v, y: v });
    const stroke = v === 0 ? '#6B7280' : '#D1D5DB'; // neutral-text_muted : neutral-border
    return <g key={v}><line x1={p.x} y1={0} x2={p.x} y2={svgSize} stroke={stroke} strokeWidth={0.5} /><line x1={0} y1={p.y} x2={svgSize} y2={p.y} stroke={stroke} strokeWidth={0.5} /></g>;
  });

  const lineStart = toSvgCoords({ x: -gridSize, y: m * -gridSize + c });
  const lineEnd = toSvgCoords({ x: gridSize, y: m * gridSize + c });

  // Visual aids for dragging
  const initialSvg = toSvgCoords(initialPoint);
  const reflectedSvg = toSvgCoords(reflectedPos);
  const midpoint = { x: (initialSvg.x + reflectedSvg.x) / 2, y: (initialSvg.y + reflectedSvg.y) / 2 };
  const slope = (reflectedSvg.y - initialSvg.y) / (reflectedSvg.x - initialSvg.x);
  const perpendicularSlope = -1/m;
  const isPerpendicular = Math.abs(slope - perpendicularSlope) < 0.1; // Tolerance for interaction
  
  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 rounded-card border-2 border-gray-200 w-full max-w-md mx-auto">
      <svg ref={svgRef} viewBox={`0 0 ${svgSize} ${svgSize}`} className={`w-full h-auto ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove} onTouchEnd={handleDragEnd}
      >
        {renderGrid()}
        <line x1={lineStart.x} y1={lineStart.y} x2={lineEnd.x} y2={lineEnd.y} stroke="#3B82F6" strokeWidth="2" strokeDasharray="4" /> {/* blue-500 */}

        {isDragging && (
          <g className="pointer-events-none">
            <line x1={initialSvg.x} y1={initialSvg.y} x2={reflectedSvg.x} y2={reflectedSvg.y} stroke={isPerpendicular ? "#3B82F6" : "#FBBF24"} strokeWidth="1.5" strokeDasharray="3"/> {/* blue-500 : yellow-400 */}
            <circle cx={midpoint.x} cy={midpoint.y} r="3" fill="#DC2626" /> {/* red-600 */}
            <text x={midpoint.x + 5} y={midpoint.y - 5} fontSize="9" fill="#374151"> {/* neutral-text */}
                m ≈ {(-slope * scale / scale).toFixed(2)}
            </text>
          </g>
        )}

        {/* Original Point */}
        <circle cx={initialSvg.x} cy={initialSvg.y} r="6" fill="#10B981" /> {/* green-500 */}
        <text x={initialSvg.x - 8} y={initialSvg.y - 8} fontSize="12" fontWeight="bold" fill="#059669" textAnchor="end">A({initialPoint.x}, {initialPoint.y})</text> {/* green-600 */}
        
        {/* Reflected Point (Draggable) */}
        <g onMouseDown={handleDragStart} onTouchStart={handleDragStart}>
          <circle cx={reflectedSvg.x} cy={reflectedSvg.y} r="10" fill={isCorrect ? "rgb(99, 102, 241)" : "rgb(129, 140, 248)"} fillOpacity="0.5" /> {/* blue-500 / blue-400 */}
          <circle cx={reflectedSvg.x} cy={reflectedSvg.y} r="6" fill={isCorrect ? "rgb(79, 70, 229)" : "rgb(99, 102, 241)"} stroke="white" strokeWidth="2" /> {/* blue-600 / blue-500 */}
          <text x={reflectedSvg.x + 8} y={reflectedSvg.y + 8} fontSize="12" fontWeight="bold" fill="rgb(79, 70, 229)" textAnchor="start">A'({reflectedPos.x}, {reflectedPos.y})</text> {/* blue-600 */}
        </g>
      </svg>
      <div className="mt-4 p-3 bg-blue-100 text-blue-800 rounded-lg text-sm font-semibold text-center w-full">
         The slope of the line connecting A and A' should be <strong>{perpendicularSlope.toFixed(2)}</strong>.
      </div>
      {isCorrect && <div className="mt-2 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full">Correct Position!</div>}
    </div>
  );
};

export default ObliqueLineReflectionWidget;