
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ShapeReflectionConfig } from '../types';

interface Point {
  x: number;
  y: number;
}

interface ShapeReflectionYAxisWidgetProps extends ShapeReflectionConfig {
  onCompletion: (isComplete: boolean) => void;
}

const ShapeReflectionYAxisWidget: React.FC<ShapeReflectionYAxisWidgetProps> = ({
  gridSize,
  shape,
  reflectionAxis,
  onCompletion,
}) => {
  const [reflectedVertices, setReflectedVertices] = useState<Record<string, Point>>(
    shape.vertices.reduce((acc, v) => ({ ...acc, [v.id]: { x: v.x, y: v.y } }), {})
  );
  const [draggedVertexId, setDraggedVertexId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const isCorrect = shape.vertices.every(v => {
    const reflectedV = reflectedVertices[v.id];
    if (reflectionAxis === 'y') {
      return reflectedV.x === -v.x && reflectedV.y === v.y;
    } else { // reflectionAxis === 'x'
      return reflectedV.x === v.x && reflectedV.y === -v.y;
    }
  });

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

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent, id: string) => {
    e.preventDefault();
    setDraggedVertexId(id);
  };

  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedVertexId) return;
    e.preventDefault();
    const svgCoords = getPointerPosition(e);
    const gridCoords = fromSvgCoords(svgCoords);
    setReflectedVertices(prev => ({
      ...prev,
      [draggedVertexId]: gridCoords,
    }));
  }, [draggedVertexId, fromSvgCoords, getPointerPosition]);

  const handleDragEnd = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setDraggedVertexId(null);
  }, []);

  const renderGrid = () => {
    const lines = [];
    for (let i = -gridSize; i <= gridSize; i++) {
      const isAxis = i === 0;
      const stroke = isAxis ? '#6B7280' : '#D1D5DB'; // neutral-text_muted : neutral-border
      const strokeWidth = isAxis ? 1 : 0.5;
      lines.push(<line key={`v-${i}`} x1={origin.x + i * scale} y1={0} x2={origin.x + i * scale} y2={svgSize} stroke={stroke} strokeWidth={strokeWidth} />);
      lines.push(<line key={`h-${i}`} x1={0} y1={origin.y + i * scale} x2={svgSize} y2={origin.y + i * scale} stroke={stroke} strokeWidth={strokeWidth} />);
    }
    return lines;
  };

  const originalSvgVerticesForPolygon = shape.vertices.map(v => toSvgCoords(v));
  const reflectedSvgVertices = Object.entries(reflectedVertices).map(([id, pos]) => ({ id, ...toSvgCoords(pos) }));

  const getPolygonPoints = (vertices: { x: number; y: number }[]) => vertices.map(v => `${v.x},${v.y}`).join(' ');

  // Dynamic label positioning
  const getLabelProps = (gridPoint: Point, isReflected: boolean) => {
      let textAnchor: 'start' | 'end' | 'middle' = 'start';
      let xOffset = 12;
      let yOffset = 4;

      if (reflectionAxis === 'y') {
          textAnchor = gridPoint.x < 0 ? 'start' : 'end';
          xOffset = gridPoint.x < 0 ? (isReflected ? 14 : 12) : (isReflected ? -14 : -12);
      } else { // reflectionAxis === 'x'
          textAnchor = 'middle';
          xOffset = 0;
          yOffset = gridPoint.y >= 0 ? (isReflected ? -10 : -10) : (isReflected ? 18 : 18);
      }
      return { textAnchor, xOffset, yOffset };
  }

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 rounded-card border-2 border-gray-200 w-full max-w-md mx-auto">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className={`w-full h-auto ${draggedVertexId ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <defs>
            <filter id="glow-sym" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        {renderGrid()}
        {/* Mirror Line */}
        <line
          x1={reflectionAxis === 'y' ? origin.x : 0}
          y1={reflectionAxis === 'y' ? 0 : origin.y}
          x2={reflectionAxis === 'y' ? origin.x : svgSize}
          y2={reflectionAxis === 'y' ? svgSize : origin.y}
          stroke="#3B82F6" // blue-500
          strokeWidth="3"
          filter="url(#glow-sym)"
        />

        {/* Original Shape */}
        <polygon points={getPolygonPoints(originalSvgVerticesForPolygon)} fill="#10B981" fillOpacity="0.3" stroke="#059669" strokeWidth="2" /> {/* green-500 / green-600 */}
        {shape.vertices.map(v => {
            const svgP = toSvgCoords(v);
            const { textAnchor, xOffset, yOffset } = getLabelProps(v, false);
            return (
                <g key={`orig-${v.id}`}>
                    <circle cx={svgP.x} cy={svgP.y} r="5" fill="#059669" /> {/* green-600 */}
                    <text x={svgP.x + xOffset} y={svgP.y + yOffset} fontSize="11" fontWeight="bold" fill="#059669" textAnchor={textAnchor as any}> {/* green-600 */}
                        {v.id} ({v.x}, {v.y})
                    </text>
                </g>
            );
        })}

        {/* Reflected Shape */}
        <polygon points={getPolygonPoints(reflectedSvgVertices)} fill="rgb(99, 102, 241)" fillOpacity="0.3" stroke="rgb(79, 70, 229)" strokeWidth="2" /> {/* blue-500 / blue-600 */}
        {reflectedSvgVertices.map(v => {
            const gridPos = fromSvgCoords(v);
            const { textAnchor, xOffset, yOffset } = getLabelProps(gridPos, true);
            return(
             <g
                key={`reflected-${v.id}`}
                onMouseDown={(e) => handleDragStart(e, v.id)}
                onTouchStart={(e) => handleDragStart(e, v.id)}
             >
                <circle cx={v.x} cy={v.y} r="8" fill="rgb(129, 140, 248)" fillOpacity="0.5" /> {/* blue-400 */}
                <circle cx={v.x} cy={v.y} r="5" fill="rgb(79, 70, 229)" stroke="white" strokeWidth="1.5" /> {/* blue-600 */}
                <text x={v.x + xOffset} y={v.y + yOffset} fontSize="11" fontWeight="bold" fill="rgb(79, 70, 229)" textAnchor={textAnchor as any}>{v.id}' ({gridPos.x},{gridPos.y})</text> {/* blue-600 */}
            </g>
        )})}
      </svg>
      {isCorrect && (
         <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full">
            Perfect Reflection!
        </div>
      )}
    </div>
  );
};

export default ShapeReflectionYAxisWidget;