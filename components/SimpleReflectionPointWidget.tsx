
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { SimpleReflectionPointConfig } from '../types';

interface Point {
  x: number;
  y: number;
}

interface SimpleReflectionPointWidgetProps extends SimpleReflectionPointConfig {
  onCompletion: (isComplete: boolean) => void;
}

const SimpleReflectionPointWidget: React.FC<SimpleReflectionPointWidgetProps> = ({
  gridSize,
  initialPoint,
  reflectionAxis,
  onCompletion,
}) => {
  const [reflectedPos, setReflectedPos] = useState<Point>({ x: initialPoint.x, y: initialPoint.y });
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const correctPos = {
    x: reflectionAxis === 'y' ? -initialPoint.x : initialPoint.x,
    y: reflectionAxis === 'x' ? -initialPoint.y : initialPoint.y,
  };

  const isCorrect = reflectedPos.x === correctPos.x && reflectedPos.y === correctPos.y;

  useEffect(() => {
    onCompletion(isCorrect);
  }, [isCorrect, onCompletion]);

  const viewBoxSize = gridSize * 2;
  const scale = 20;
  const svgSize = viewBoxSize * scale;
  const origin = { x: svgSize / 2, y: svgSize / 2 };

  const toSvgCoords = useCallback((p: Point): Point => ({
    x: origin.x + p.x * scale,
    y: origin.y - p.y * scale,
  }), [origin, scale]);

  const fromSvgCoords = useCallback((svgP: Point): Point => {
    const gridX = (svgP.x - origin.x) / scale;
    const gridY = (origin.y - svgP.y) / scale;
    return {
      x: Math.round(gridX),
      y: Math.round(gridY),
    };
  }, [origin, scale]);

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
    const transformedPoint = svgPoint.matrixTransform(invertedMatrix);
    return { x: transformedPoint.x, y: transformedPoint.y };
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const svgCoords = getPointerPosition(e);
    const gridCoords = fromSvgCoords(svgCoords);
    setReflectedPos(gridCoords);
  }, [isDragging, fromSvgCoords, getPointerPosition]);

  const handleDragEnd = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const initialSvg = toSvgCoords(initialPoint);
  const reflectedSvg = toSvgCoords(reflectedPos);

  const renderGrid = () => {
    const lines = [];
    for (let i = -gridSize; i <= gridSize; i++) {
      const isAxis = i === 0;
      const stroke = isAxis ? '#6B7280' : '#D1D5DB'; // neutral-text_muted : neutral-border
      const strokeWidth = isAxis ? 1 : 0.5;
      // Vertical lines
      lines.push(<line key={`v-${i}`} x1={origin.x + i * scale} y1={0} x2={origin.x + i * scale} y2={svgSize} stroke={stroke} strokeWidth={strokeWidth} />);
      // Horizontal lines
      lines.push(<line key={`h-${i}`} x1={0} y1={origin.y + i * scale} x2={svgSize} y2={origin.y + i * scale} stroke={stroke} strokeWidth={strokeWidth} />);
    }
    return lines;
  };

  const renderAxisLabels = () => {
    const labels = [];
    for (let i = -gridSize; i <= gridSize; i++) {
        if (i !== 0 && i % 2 === 0) {
            labels.push(<text key={`lx-${i}`} x={toSvgCoords({x: i, y: 0}).x} y={toSvgCoords({x:i, y:0}).y + 12} fontSize="8" textAnchor="middle" fill="#6B7280">{i}</text>); // neutral-text_muted
            labels.push(<text key={`ly-${i}`} x={toSvgCoords({x: 0, y: i}).x - 8} y={toSvgCoords({x:0, y:i}).y + 3} fontSize="8" textAnchor="end" fill="#6B7280">{i}</text>); // neutral-text_muted
        }
    }
    return labels;
  };
  
  // Dynamic label positioning for original point A
  const aLabelAnchor = initialPoint.x < 0 ? 'start' : 'end';
  const aLabelXOffset = initialPoint.x < 0 ? 8 : -8;
  
  // Dynamic label positioning for reflected point A'
  const aPrimeLabelAnchor = reflectedPos.x >= 0 ? 'end' : 'start';
  const aPrimeLabelXOffset = reflectedPos.x >= 0 ? -10 : 10;

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 rounded-card border-2 border-gray-200 w-full max-w-md mx-auto">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className="w-full h-auto cursor-grab"
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        {renderGrid()}
        {renderAxisLabels()}
        {/* Reflection Axis (Mirror) */}
        <line
          x1={reflectionAxis === 'y' ? origin.x : 0}
          y1={reflectionAxis === 'y' ? 0 : origin.y}
          x2={reflectionAxis === 'y' ? origin.x : svgSize}
          y2={reflectionAxis === 'y' ? svgSize : origin.y}
          stroke="#3B82F6" // blue-500
          strokeWidth="3"
          filter="url(#glow)"
        />

        {/* Dragging visual aids */}
        {isDragging && (
          <g>
            <line x1={initialSvg.x} y1={initialSvg.y} x2={toSvgCoords({x: 0, y: initialPoint.y}).x} y2={initialSvg.y} stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="4"/> {/* yellow-400 */}
            <rect x={Math.min(initialSvg.x, toSvgCoords({x: 0, y: initialPoint.y}).x)} y={initialSvg.y - 20} width={Math.abs(initialPoint.x) * scale} height="18" fill="white" fillOpacity="0.7" />
            <text x={toSvgCoords({x: initialPoint.x / 2, y: initialPoint.y}).x} y={initialSvg.y - 8} fontSize="10" fill="#FBBF24" textAnchor="middle"> {/* yellow-400 */}
              Distance: {Math.abs(initialPoint.x)}
            </text>
          </g>
        )}
        
        {/* Original Point */}
        <circle cx={initialSvg.x} cy={initialSvg.y} r="6" fill="#10B981" /> {/* green-500 */}
        <text x={initialSvg.x + aLabelXOffset} y={initialSvg.y + 4} fontSize="12" fontWeight="bold" fill="#059669" textAnchor={aLabelAnchor}>A ({initialPoint.x}, {initialPoint.y})</text> {/* green-600 */}
        
        {/* Reflected Point (Draggable) */}
        <g
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          className="cursor-grabbing"
        >
          <circle cx={reflectedSvg.x} cy={reflectedSvg.y} r="10" fill={isCorrect ? "rgb(99, 102, 241)" : "rgb(129, 140, 248)"} fillOpacity="0.5" /> {/* blue-500 / blue-400 */}
          <circle cx={reflectedSvg.x} cy={reflectedSvg.y} r="6" fill={isCorrect ? "rgb(79, 70, 229)" : "rgb(99, 102, 241)"} stroke="white" strokeWidth="2" /> {/* blue-600 / blue-500 */}
          <text x={reflectedSvg.x + aPrimeLabelXOffset} y={reflectedSvg.y + 5} fontSize="12" fontWeight="bold" fill="rgb(79, 70, 229)" textAnchor={aPrimeLabelAnchor}>A' ({reflectedPos.x}, {reflectedPos.y})</text> {/* blue-600 */}
        </g>
      </svg>
      {isDragging && !isCorrect && (
         <div className="mt-4 p-3 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-semibold text-center w-full">
            The reflection A' must be at the same distance from the mirror as the original point A.
        </div>
      )}
      {isCorrect && (
         <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full">
            Correct Position!
        </div>
      )}
    </div>
  );
};

export default SimpleReflectionPointWidget;