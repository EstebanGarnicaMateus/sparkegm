import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { DiagonalReflectionConfig, Point, ShapeVertex } from '../types';

const DiagonalReflectionWidget: React.FC<DiagonalReflectionConfig & { onCompletion: (isComplete: boolean) => void; }> = ({
  gridSize,
  initialPoint,
  shape,
  lineType,
  onCompletion,
}) => {
  const isShapeMode = !!shape;
  // FIX: Ensure `itemsToReflect` is a well-typed array by explicitly constructing it based on the available props.
  // This resolves issues where `initialPoint` could be undefined, leading to runtime errors and incorrect types.
  const itemsToReflect = useMemo<ShapeVertex[]>(() => {
    const result: ShapeVertex[] = [];
    if (isShapeMode && shape) {
      result.push(...shape.vertices);
    } else if (initialPoint) {
      // FIX: Assign a default 'id' to initialPoint to conform to ShapeVertex.
      result.push({ ...initialPoint, id: 'A' });
    }
    return result;
  }, [isShapeMode, shape, initialPoint]);
  
  const [reflectedItems, setReflectedItems] = useState<Record<string, Point>>(() =>
    // FIX: Initialize `reflectedItems` state correctly from the well-typed `itemsToReflect`.
    // The `item.id` can now be used directly without a fallback, and the initial value for reduce is properly typed.
    itemsToReflect.reduce((acc, item) => ({ ...acc, [item.id]: { x: item.x, y: item.y } }), {} as Record<string, Point>)
  );
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const isCorrect = itemsToReflect.every((item: ShapeVertex) => {
    // FIX: Use `item.id` directly as it's now guaranteed to exist.
    const id = item.id;
    const reflected = reflectedItems[id];
    if (lineType === 'y=x') return reflected.x === item.y && reflected.y === item.x;
    if (lineType === 'y=-x') return reflected.x === -item.y && reflected.y === -item.x;
    return false;
  });

  useEffect(() => { onCompletion(isCorrect); }, [isCorrect, onCompletion]);

  const viewBoxSize = gridSize * 2; // For -gridSize to +gridSize range
  const scale = 20; // Pixels per grid unit
  const svgSize = viewBoxSize * scale; // Total SVG dimension
  const origin = { x: svgSize / 2, y: svgSize / 2 }; // Center of the SVG

  const toSvgCoords = useCallback((p: Point): Point => ({ x: origin.x + p.x * scale, y: origin.y - p.y * scale }), [origin.x, origin.y, scale]);
  const fromSvgCoords = useCallback((svgP: Point): Point => ({
    x: Math.round((svgP.x - origin.x) / scale), // Round to nearest integer grid coordinate
    y: Math.round((origin.y - svgP.y) / scale), // Round to nearest integer grid coordinate
  }), [origin.x, origin.y, scale]);

  const getPointerPosition = useCallback((e: React.MouseEvent | React.TouchEvent): Point => {
    if (!svgRef.current) return { x: 0, y: 0 }; // Return default if SVG ref is not available
    const svgPoint = svgRef.current.createSVGPoint(); // Create an SVGPoint for coordinate transformation
    if ('touches' in e) { // Handle touch events
      svgPoint.x = e.touches[0].clientX;
      svgPoint.y = e.touches[0].clientY;
    } else { // Handle mouse events
      svgPoint.x = e.clientX;
      svgPoint.y = e.clientY;
    }
    const invertedMatrix = svgRef.current.getScreenCTM()?.inverse(); // Get inverse of screen transformation matrix
    // Transform the screen point to SVG coordinates
    const transformedPoint = invertedMatrix ? svgPoint.matrixTransform(invertedMatrix) : svgPoint; // If no matrix, use original SVGPoint (which has x,y)
    return { x: transformedPoint.x, y: transformedPoint.y }; // Return transformed point
  }, [svgRef]); // Dependency: svgRef

  const handleDragStart = useCallback((e: React.MouseEvent | React.TouchEvent, id: string) => {
    e.preventDefault(); // Prevent default browser behavior (e.g., scrolling on touch)
    setDraggedId(id); // Set the ID of the vertex being dragged
  }, []); // Empty dependency array
  const handleDragEnd = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setDraggedId(null); // Clear the dragged vertex ID
  }, []); // Empty dependency array
  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!draggedId) return; // Only process if a vertex is being dragged
    e.preventDefault();
    const gridCoords = fromSvgCoords(getPointerPosition(e)); // Get grid coordinates from pointer position
    setReflectedItems(prev => ({ ...prev, [draggedId]: gridCoords })); // Update the position of the dragged vertex
  }, [draggedId, fromSvgCoords, getPointerPosition]); // Dependencies: draggedId, fromSvgCoords, getPointerPosition

  const renderGrid = useCallback(() => {
    const lines = [];
    for (let i = -gridSize; i <= gridSize; i++) {
      const isAxis = i === 0;
      const stroke = isAxis ? '#6B7280' : '#D1D5DB'; // Darker for axes, lighter for grid lines
      const strokeWidth = isAxis ? 1 : 0.5;
      // Vertical lines
      lines.push(<line key={`v-${i}`} x1={origin.x + i * scale} y1={0} x2={origin.x + i * scale} y2={svgSize} stroke={stroke} strokeWidth={strokeWidth} />);
      // Horizontal lines
      lines.push(<line key={`h-${i}`} x1={0} y1={origin.y + i * scale} x2={svgSize} y2={origin.y + i * scale} stroke={stroke} strokeWidth={strokeWidth} />);
    }
    return lines;
  }, [gridSize, origin.x, origin.y, scale, svgSize]); // Dependencies for grid rendering

  const getPolygonPoints = useCallback((vertices: Point[]) => vertices.map(v => `${v.x},${v.y}`).join(' '), []); // Memoize for performance

  const getPerpendicularIntersection = useCallback((p: Point): Point => {
    if (lineType === 'y=x') return { x: (p.x + p.y) / 2, y: (p.x + p.y) / 2 }; // Intersection for y=x
    if (lineType === 'y=-x') return { x: (p.x - p.y) / 2, y: -(p.x - p.y) / 2 }; // Intersection for y=-x
    return p; // Default return if lineType is not recognized (should not happen with union type)
  }, [lineType]); // Dependency: lineType

  // Pre-calculate SVG coordinates for performance and type clarity
  const originalSvgVertices = itemsToReflect.map(toSvgCoords);
  const reflectedSvgVertices = Object.values(reflectedItems).map(toSvgCoords);

  return (
    <div className="flex flex-col items-center bg-gray-100 p-4 rounded-card border-2 border-gray-200 w-full max-w-md mx-auto">
      <svg ref={svgRef} viewBox={`0 0 ${svgSize} ${svgSize}`} className={`w-full h-auto ${draggedId ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseMove={handleDragMove} onMouseUp={handleDragEnd} onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove} onTouchEnd={handleDragEnd}
      >
        {renderGrid()}
        <line
          x1={toSvgCoords({ x: -gridSize, y: lineType === 'y=x' ? -gridSize : gridSize }).x}
          y1={toSvgCoords({ x: -gridSize, y: lineType === 'y=x' ? -gridSize : gridSize }).y}
          x2={toSvgCoords({ x: gridSize, y: lineType === 'y=x' ? gridSize : -gridSize }).x}
          y2={toSvgCoords({ x: gridSize, y: lineType === 'y=x' ? gridSize : -gridSize }).y}
          stroke="#3B82F6" strokeWidth="2" strokeDasharray="4" // blue-500
        />

        {/* Original Shape/Point (Non-draggable) */}
        {isShapeMode && <polygon points={getPolygonPoints(originalSvgVertices)} fill="#10B981" fillOpacity="0.3" stroke="#059669" strokeWidth="2" />} {/* green-500 / green-600 */}
        {itemsToReflect.map((item: ShapeVertex, index) => { // Use index for key if item.id is not unique
            const svgP = originalSvgVertices[index]; // Use pre-calculated SVG coordinates
            // FIX: Explicitly construct a Point object for clarity, though ShapeVertex implicitly works
            const intP = toSvgCoords(getPerpendicularIntersection({x: item.x, y: item.y})); // Calculate intersection for aids

            // Show reflection aid only when dragging the corresponding reflected point
            const showAid = draggedId === item.id;

            // For the original point, the aid line goes from the point to its perpendicular intersection on the mirror line
            const aidLine = showAid ? <line x1={svgP.x} y1={svgP.y} x2={intP.x} y2={intP.y} stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3"/> : null; {/* yellow-400 */}

            return (<g key={`orig-${item.id}`}>
                {aidLine}
                <circle cx={svgP.x} cy={svgP.y} r="5" fill={isShapeMode ? "#059669" : "#10B981"} /> {/* green-600 / green-500 */}
                <text x={svgP.x + 8} y={svgP.y - 8} fontSize="11" fontWeight="bold" fill="#059669" textAnchor="start">{item.id} ({item.x},{item.y})</text> {/* green-600 */}
            </g>);
        })}
        
        {/* Reflected Shape/Point (Draggable) */}
        {isShapeMode && <polygon points={getPolygonPoints(reflectedSvgVertices)} fill="rgb(99, 102, 241)" fillOpacity="0.3" stroke="rgb(79, 70, 229)" strokeWidth="2" />} {/* blue-500 / blue-600 */}
        {itemsToReflect.map((originalItem, index) => { // Map over original items to ensure stable keys and access original properties
            const id = originalItem.id;
            const pos = reflectedItems[id]; // Get the current reflected position for this ID
            const svgP = reflectedSvgVertices[index]; // Use pre-calculated SVG coordinates
            // FIX: Explicitly construct a Point object for clarity, though `pos` is already `Point`
            const intP = toSvgCoords(getPerpendicularIntersection({x: pos.x, y: pos.y})); // Calculate intersection for aids

            // Show reflection aid only when dragging this specific reflected point
            const showAid = draggedId === id;

            // For the reflected point, the aid line goes from the point to its perpendicular intersection on the mirror line
            const aidLine = showAid ? <line x1={svgP.x} y1={svgP.y} x2={intP.x} y2={intP.y} stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3"/> : null; {/* blue-500 */}

            return (
                <g key={`reflected-${id}`} onMouseDown={(e) => handleDragStart(e, id)} onTouchStart={(e) => handleDragStart(e, id)}>
                    {aidLine}
                      <circle cx={svgP.x} cy={svgP.y} r="8" fill="rgb(129, 140, 248)" fillOpacity="0.5" /> {/* blue-400 */}
                      <circle cx={svgP.x} cy={svgP.y} r="5" fill="rgb(79, 70, 229)" stroke="white" strokeWidth="1.5" /> {/* blue-600 */}
                      <text x={svgP.x + 8} y={svgP.y + 12} fontSize="11" fontWeight="bold" fill="rgb(79, 70, 229)" textAnchor="start">{id}' ({pos.x},{pos.y})</text> {/* blue-600 */}
                </g>
            );
        })}
      </svg>
      {isCorrect && <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full">Correct Reflection!</div>}
    </div>
  );
};

export default DiagonalReflectionWidget;