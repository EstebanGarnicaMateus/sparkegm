
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArbitraryLineShapeReflectionConfig } from '../types';

interface Point {
  x: number;
  y: number;
}

interface ArbitraryLineShapeReflectionWidgetProps extends ArbitraryLineShapeReflectionConfig {
  onCompletion: (isComplete: boolean) => void;
}

const ArbitraryLineShapeReflectionWidget: React.FC<ArbitraryLineShapeReflectionWidgetProps> = ({
  gridSize,
  shape,
  reflectionLine,
  onCompletion,
}) => {
  const [reflectedVertices, setReflectedVertices] = useState<Record<string, Point>>(
    shape.vertices.reduce((acc, v) => ({ ...acc, [v.id]: { x: v.x, y: v.y } }), {})
  );
  const [draggedVertexId, setDraggedVertexId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const isCorrect = shape.vertices.every(v => {
    const reflectedV = reflectedVertices[v.id];
    if (reflectionLine.type === 'horizontal') {
        return reflectedV.x === v.x && reflectedV.y === (2 * reflectionLine.value - v.y);
    }
    // Vertical case can be added here if needed
    return false;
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

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent, id: string) => { e.preventDefault(); setDraggedVertexId(id); };
  const handleDragEnd = useCallback((e: React.MouseEvent | React.TouchEvent) => { e.preventDefault(); setDraggedVertexId(null); }, []);

  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedVertexId) return;
    e.preventDefault();
    const svgCoords = getPointerPosition(e);
    const gridCoords = fromSvgCoords(svgCoords);
    setReflectedVertices(prev => ({ ...prev, [draggedVertexId]: gridCoords }));
  }, [draggedVertexId, fromSvgCoords]);
  
  const originalSvgVertices = shape.vertices.map(v => ({...v, ...toSvgCoords(v)}));
  const reflectedSvgVertices = Object.entries(reflectedVertices).map(([id, pos]) => ({ id, ...toSvgCoords(pos) }));
  const lineSvgY = toSvgCoords({ x: 0, y: reflectionLine.value }).y;

  const getPolygonPoints = (vertices: { x: number; y: number }[]) => vertices.map(v => `${v.x},${v.y}`).join(' ');

  const draggedOriginalVertex = draggedVertexId ? shape.vertices.find(v => v.id === draggedVertexId) : null;

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 rounded-card border-2 border-gray-200 w-full max-w-md mx-auto">
      <svg ref={svgRef} viewBox={`0 0 ${svgSize} ${svgSize}`} className={`w-full h-auto ${draggedVertexId ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove} onTouchEnd={handleDragEnd}
      >
        {/* Grid */}
        {Array.from({ length: gridSize * 2 + 1 }).map((_, i) => {
            const pos = (i - gridSize) * scale + origin.x;
            const stroke = (i-gridSize) === 0 ? '#6B7280' : '#D1D5DB'; // neutral-text_muted : neutral-border
            return <g key={i}><line x1={pos} y1={0} x2={pos} y2={svgSize} stroke={stroke} strokeWidth={0.5} /><line x1={0} y1={pos} x2={svgSize} y2={pos} stroke={stroke} strokeWidth={0.5} /></g>
        })}

        {/* Reflection Line */}
        <line x1={0} y1={lineSvgY} x2={svgSize} y2={lineSvgY} stroke="#3B82F6" strokeWidth="2" strokeDasharray="4" /> {/* blue-500 */}

        {/* Dragging Visual Aids */}
        {draggedVertexId && draggedOriginalVertex && (
            <g className="pointer-events-none">
                {(()=>{
                    const origSvg = toSvgCoords(draggedOriginalVertex);
                    const draggedSvg = toSvgCoords(reflectedVertices[draggedVertexId]);
                    const distToMirror = Math.abs(draggedOriginalVertex.y - reflectionLine.value);
                    const distReflectedToMirror = Math.abs(reflectedVertices[draggedVertexId].y - reflectionLine.value);
                    return (<>
                        <line x1={origSvg.x} y1={origSvg.y} x2={origSvg.x} y2={lineSvgY} stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3"/> {/* yellow-400 */}
                        <text x={origSvg.x + 5} y={(origSvg.y + lineSvgY) / 2} fontSize="10" fill="#FBBF24" alignmentBaseline="middle">d={distToMirror.toFixed(1)}</text> {/* yellow-400 */}
                        <line x1={draggedSvg.x} y1={draggedSvg.y} x2={draggedSvg.x} y2={lineSvgY} stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3"/> {/* blue-500 */}
                        <text x={draggedSvg.x + 5} y={(draggedSvg.y + lineSvgY) / 2} fontSize="10" fill="#1E40AF" alignmentBaseline="middle">d={distReflectedToMirror.toFixed(1)}</text> {/* blue-800 */}
                    </>);
                })()}
            </g>
        )}

        {/* Original Shape */}
        <polygon points={getPolygonPoints(originalSvgVertices)} fill="#10B981" fillOpacity="0.3" stroke="#059669" strokeWidth="2" /> {/* green-500 / green-600 */}
        {originalSvgVertices.map(v => (
            <g key={`orig-${v.id}`}>
                <circle cx={v.x} cy={v.y} r="5" fill="#059669" /> {/* green-600 */}
                <text x={v.x} y={v.y - 10} fontSize="11" fontWeight="bold" fill="#059669" textAnchor="middle">{v.id}</text> {/* green-600 */}
            </g>
        ))}

        {/* Reflected Shape */}
        <polygon points={getPolygonPoints(reflectedSvgVertices)} fill="rgb(99, 102, 241)" fillOpacity="0.3" stroke="rgb(79, 70, 229)" strokeWidth="2" /> {/* blue-500 / blue-600 */}
        {reflectedSvgVertices.map(v => {
            const gridPos = fromSvgCoords(v);
            return (
                <g key={`reflected-${v.id}`} onMouseDown={(e) => handleDragStart(e, v.id)} onTouchStart={(e) => handleDragStart(e, v.id)}>
                    <circle cx={v.x} cy={v.y} r="8" fill="rgb(129, 140, 248)" fillOpacity="0.5" /> {/* blue-400 */}
                    <circle cx={v.x} cy={v.y} r="5" fill="rgb(79, 70, 229)" stroke="white" strokeWidth="1.5" /> {/* blue-600 */}
                    <text x={v.x} y={v.y - 12} fontSize="11" fontWeight="bold" fill="rgb(79, 70, 229)" textAnchor="middle">{v.id}' ({gridPos.x},{gridPos.y})</text> {/* blue-600 */}
                </g>
            )
        })}
      </svg>
      {isCorrect && (
         <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full">
            Perfect Reflection!
        </div>
      )}
    </div>
  );
};

export default ArbitraryLineShapeReflectionWidget;