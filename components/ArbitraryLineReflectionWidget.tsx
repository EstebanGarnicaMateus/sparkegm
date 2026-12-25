
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArbitraryLineReflectionConfig } from '../types';

interface Point {
  x: number;
  y: number;
}

interface ArbitraryLineReflectionWidgetProps extends ArbitraryLineReflectionConfig {
  onCompletion: (isComplete: boolean) => void;
}

const ArbitraryLineReflectionWidget: React.FC<ArbitraryLineReflectionWidgetProps> = ({
  gridSize,
  initialPoint,
  reflectionLine,
  onCompletion,
}) => {
  const [reflectedPos, setReflectedPos] = useState<Point>({ x: initialPoint.x, y: initialPoint.y });
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const correctPos = {
    x: reflectionLine.type === 'vertical' ? 2 * reflectionLine.value - initialPoint.x : initialPoint.x,
    y: reflectionLine.type === 'horizontal' ? 2 * reflectionLine.value - initialPoint.y : initialPoint.y,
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
    return { x: Math.round(gridX), y: Math.round(gridY) };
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
    return svgPoint.matrixTransform(invertedMatrix);
  };
  
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragEnd = useCallback((e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); setIsDragging(false); }, []);

  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const svgCoords = getPointerPosition(e);
    const gridCoords = fromSvgCoords(svgCoords);
    setReflectedPos(gridCoords);
  }, [isDragging, fromSvgCoords]);

  const initialSvg = toSvgCoords(initialPoint);
  const reflectedSvg = toSvgCoords(reflectedPos);
  const lineSvg = toSvgCoords({ x: reflectionLine.value, y: 0 }); // for a vertical line

  const renderGrid = () => {
    const lines = [];
    for (let i = -gridSize; i <= gridSize; i++) {
      const isAxis = i === 0;
      const stroke = isAxis ? '#6B7280' : '#D1D5DB'; // neutral-text_muted : neutral-border
      lines.push(<line key={`v-${i}`} x1={toSvgCoords({x: i, y: 0}).x} y1={0} x2={toSvgCoords({x:i, y:0}).x} y2={svgSize} stroke={stroke} strokeWidth={0.5} />);
      lines.push(<line key={`h-${i}`} x1={0} y1={toSvgCoords({x:0, y:i}).y} x2={svgSize} y2={toSvgCoords({x:0, y:i}).y} stroke={stroke} strokeWidth={0.5} />);
    }
    return lines;
  };

  const distToMirror = Math.abs(initialPoint.x - reflectionLine.value);
  const distReflectedToMirror = Math.abs(reflectedPos.x - reflectionLine.value);

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 rounded-card border-2 border-gray-200 w-full max-w-md mx-auto">
      <svg
        ref={svgRef} viewBox={`0 0 ${svgSize} ${svgSize}`} className="w-full h-auto cursor-grab"
        onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove} onTouchEnd={handleDragEnd}
      >
        {renderGrid()}
        
        {/* Reflection Line (Mirror) */}
        <line
          x1={lineSvg.x} y1={0} x2={lineSvg.x} y2={svgSize}
          stroke="#3B82F6" // blue-500
          strokeWidth="2" strokeDasharray="4"
        />
        
        {/* Dragging visual aids */}
        {isDragging && (
          <g className="pointer-events-none">
            {/* Line from initial to mirror */}
            <line x1={initialSvg.x} y1={initialSvg.y} x2={lineSvg.x} y2={initialSvg.y} stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3"/> {/* yellow-400 */}
            <rect x={Math.min(initialSvg.x, lineSvg.x)} y={initialSvg.y - 20} width={distToMirror * scale} height="18" fill="white" fillOpacity="0.7" />
            <text x={(initialSvg.x + lineSvg.x) / 2} y={initialSvg.y - 8} fontSize="10" fill="#FBBF24" textAnchor="middle" fontWeight="bold"> {/* yellow-400 */}
              Distance: {distToMirror}
            </text>

            {/* Line from mirror to reflected */}
            <line x1={lineSvg.x} y1={reflectedSvg.y} x2={reflectedSvg.x} y2={reflectedSvg.y} stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3"/> {/* blue-500 */}
             <rect x={Math.min(reflectedSvg.x, lineSvg.x)} y={reflectedSvg.y - 20} width={distReflectedToMirror * scale} height="18" fill="white" fillOpacity="0.7" />
            <text x={(lineSvg.x + reflectedSvg.x) / 2} y={reflectedSvg.y - 8} fontSize="10" fill="#1E40AF" textAnchor="middle" fontWeight="bold"> {/* blue-800 */}
              Distance: {distReflectedToMirror}
            </text>
          </g>
        )}
        
        {/* Original Point */}
        <circle cx={initialSvg.x} cy={initialSvg.y} r="6" fill="#10B981" /> {/* green-500 */}
        <text x={initialSvg.x - 8} y={initialSvg.y + 4} fontSize="12" fontWeight="bold" fill="#059669" textAnchor="end">A ({initialPoint.x}, {initialPoint.y})</text> {/* green-600 */}
        
        {/* Reflected Point (Draggable) */}
        <g onMouseDown={handleDragStart} onTouchStart={handleDragStart} className="cursor-grabbing">
          <circle cx={reflectedSvg.x} cy={reflectedSvg.y} r="10" fill={isCorrect ? "rgb(99, 102, 241)" : "rgb(129, 140, 248)"} fillOpacity="0.5" /> {/* blue-500 / blue-400 */}
          <circle cx={reflectedSvg.x} cy={reflectedSvg.y} r="6" fill={isCorrect ? "rgb(79, 70, 229)" : "rgb(99, 102, 241)"} stroke="white" strokeWidth="2" /> {/* blue-600 / blue-500 */}
          <text x={reflectedSvg.x + 8} y={reflectedSvg.y + 5} fontSize="12" fontWeight="bold" fill="rgb(79, 70, 229)" textAnchor="start">A' ({reflectedPos.x}, {reflectedPos.y})</text> {/* blue-600 */}
        </g>
      </svg>
      {isDragging && !isCorrect && (
         <div className="mt-4 p-3 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-semibold text-center w-full">
            The reflection A' must be at the same distance from the mirror as the original point A.
        </div>
      )}
      {isCorrect && (
         <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full">
            Excellent! You have found the correct position.
        </div>
      )}
    </div>
  );
};

export default ArbitraryLineReflectionWidget;