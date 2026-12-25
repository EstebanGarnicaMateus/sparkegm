
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PemdasDivSubPriorityConfig } from '../types';
import Button from './Button';

interface PemdasDivSubPriorityWidgetProps extends PemdasDivSubPriorityConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface OperationCard {
  id: string;
  expression: string; // e.g., "6 ÷ 2"
  result: number;
  type: 'high-priority' | 'low-priority'; // Multi/Div vs Add/Sub
}

interface RobotSlot {
  id: number;
  title: string;
  level: 'high-priority' | 'low-priority';
  operation?: OperationCard;
  result?: number;
  isOccupied: boolean;
  acceptsType: (opType: 'high-priority' | 'low-priority') => boolean; 
}

const PemdasDivSubPriorityWidget: React.FC<PemdasDivSubPriorityWidgetProps> = ({
  expressionComponents,
  correctAnswer,
  onCompletion,
}) => {
  const [currentExpressionDisplay, setCurrentExpressionDisplay] = useState(expressionComponents.join(' '));
  const [availableOperations, setAvailableOperations] = useState<OperationCard[]>([]);
  // FIX: Initialize robotSlots with the full structure directly in useState
  const [robotSlots, setRobotSlots] = useState<RobotSlot[]>([
    {
      id: 0,
      title: 'High Priority Robot',
      level: 'high-priority',
      isOccupied: false,
      acceptsType: (opType) => opType === 'high-priority',
    },
    {
      id: 1,
      title: 'Low Priority Robot',
      level: 'low-priority',
      isOccupied: false,
      acceptsType: (opType) => opType === 'low-priority',
    },
  ]);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [incorrectDetail, setIncorrectDetail] = useState<string | null>(null);
  const [draggedOperationId, setDraggedOperationId] = useState<string | null>(null);
  const [draggingOverSlotId, setDraggingOverSlotId] = useState<number | null>(null);

  // Initial setup for operations
  useEffect(() => {
    if (availableOperations.length === 0 && feedback === 'none') {
      const ops: OperationCard[] = [
        { id: 'op-div', expression: '6 ÷ 2', result: 3, type: 'high-priority' },
        { id: 'op-sub', expression: '8 - 6', result: 2, type: 'low-priority' },
      ];
      setAvailableOperations(ops);
    }
  }, [availableOperations, feedback]); // Depend on availableOperations and feedback

  // Effect to check overall completion
  useEffect(() => {
    // The final result should be in the low-priority robot (id: 1)
    const finalResult = robotSlots.find(slot => slot.id === 1)?.result; 
    // FIX: Add explicit check for robotSlots[1] to prevent TypeError if array isn't fully populated yet.
    if (finalResult !== undefined && robotSlots[1] && robotSlots[1].isOccupied) { 
      if (finalResult === correctAnswer) {
        setFeedback('correct');
        onCompletion(true);
      } else {
        setFeedback('incorrect');
        setIncorrectDetail(
          `The final result of ${finalResult} is incorrect. Remember that division (6 ÷ 2 = 3) has **PRIORITY** over subtraction (8 - 3 = 5).`
        );
        onCompletion(false);
      }
    } else {
      onCompletion(false);
    }
  }, [robotSlots, correctAnswer, onCompletion]);


  const handleDragStart = useCallback((e: React.DragEvent, operationId: string) => {
    setDraggedOperationId(operationId);
    e.dataTransfer.setData('text/plain', operationId);
    e.dataTransfer.effectAllowed = "move"; // Indicate that the item can be moved
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, slotId: number) => {
    e.preventDefault(); // Crucial to allow dropping
    setDraggingOverSlotId(slotId);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDraggingOverSlotId(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, slotId: number) => {
    e.preventDefault();
    setDraggingOverSlotId(null);

    const droppedOperationId = e.dataTransfer.getData('text/plain'); // Get ID from dataTransfer
    if (!droppedOperationId) return;

    const droppedOperation = availableOperations.find(op => op.id === droppedOperationId);
    if (!droppedOperation) return;

    const targetSlot = robotSlots.find(slot => slot.id === slotId);
    if (!targetSlot) return; // Should not happen, as robotSlots are pre-initialized

    const newRobotSlots = [...robotSlots];
    const highPrioritySlotState = newRobotSlots.find(s => s.id === 0);

    // Reset feedback on any new drop attempt, unless it's a correct final one
    setFeedback('none'); 
    setIncorrectDetail(null);

    // General checks for dropping
    if (targetSlot.isOccupied) { // Prevent dropping into already occupied slots
      setFeedback('incorrect');
      setIncorrectDetail(`This robot slot is already occupied!`);
      return;
    }

    // Specific priority checks
    if (slotId === 0) { // Dropping into high-priority slot (Robot Nivel Alto)
      if (!targetSlot.acceptsType(droppedOperation.type)) {
        setFeedback('incorrect');
        setIncorrectDetail(
          `Wait! The ${targetSlot.title} (${targetSlot.level === 'high-priority' ? '× ÷' : '+ -'}) only accepts ${targetSlot.level === 'high-priority' ? 'multiplication or division' : 'addition or subtraction'} operations.`
        );
        return;
      }
    } else if (slotId === 1) { // Dropping into low-priority slot (Robot Nivel Bajo)
      // Must first complete the high-priority operation
      // FIX: Explicitly check highPrioritySlotState for undefined before accessing properties
      if (!highPrioritySlotState || !highPrioritySlotState.isOccupied || highPrioritySlotState.operation?.type !== 'high-priority') {
        setFeedback('incorrect');
        setIncorrectDetail("Wait! You must first solve the high-priority operation (division/multiplication) in the High Priority Robot.");
        return;
      }
      if (!targetSlot.acceptsType(droppedOperation.type)) {
        setFeedback('incorrect');
        setIncorrectDetail(
          `Wait! The ${targetSlot.title} (${targetSlot.level === 'high-priority' ? '× ÷' : '+ -'}) only accepts ${targetSlot.level === 'high-priority' ? 'multiplication or division' : 'addition or subtraction'} operations.`
        );
        return;
      }
    }

    // If checks pass, update slot
    newRobotSlots[slotId] = { ...targetSlot, operation: droppedOperation, result: droppedOperation.result, isOccupied: true };
    setRobotSlots(newRobotSlots);

    // Update available operations based on current step
    if (droppedOperation.id === 'op-div') { // If division was just completed
      const resultOfDiv = droppedOperation.result; // 3
      setAvailableOperations([{
        id: 'op-sub-final',
        expression: `8 - ${resultOfDiv}`,
        result: 8 - resultOfDiv,
        type: 'low-priority',
      }]);
      setCurrentExpressionDisplay(`8 - ${resultOfDiv}`); // Update expression display
    } else if (droppedOperation.id === 'op-sub-final') { // If the final subtraction is completed
      setAvailableOperations([]); // No more operations needed
      // Completion logic handled by useEffect
    } else {
      // This path implies an incorrect initial low-priority operation (8-6) dropped on a low-priority slot,
      // which should ideally be prevented by the "Must first complete high-priority" check.
      // If reached, it's an invalid state.
      setAvailableOperations([]);
    }
    
    setDraggedOperationId(null); // Clear dragged ID after successful drop
  }, [availableOperations, robotSlots]);

  const resetWidget = useCallback(() => {
    setCurrentExpressionDisplay(expressionComponents.join(' '));
    setAvailableOperations([
      { id: 'op-div', expression: '6 ÷ 2', result: 3, type: 'high-priority' },
      { id: 'op-sub', expression: '8 - 6', result: 2, type: 'low-priority' },
    ]);
    setRobotSlots([
      {
        id: 0,
        title: 'High Priority Robot',
        level: 'high-priority',
        isOccupied: false,
        acceptsType: (opType) => opType === 'high-priority',
      },
      {
        id: 1,
        title: 'Low Priority Robot',
        level: 'low-priority',
        isOccupied: false,
        acceptsType: (opType) => opType === 'low-priority',
      },
    ]);
    setFeedback('none');
    setIncorrectDetail(null);
    setDraggedOperationId(null);
    setDraggingOverSlotId(null);
  }, [expressionComponents]);

  const currentDraggedOp = availableOperations.find(op => op.id === draggedOperationId);

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4">
        Solve: <span className="text-brand-primary">{currentExpressionDisplay}</span>
      </h3>

      <div className="flex flex-col items-center w-full mb-6">
        <h4 className="text-xl font-semibold text-neutral-text_muted mb-3">Available Operations:</h4>
        <div className="flex justify-center flex-wrap gap-3">
          {availableOperations.map((op) => (
            <div
              key={op.id}
              draggable="true" // Ensure draggable is explicitly true
              onDragStart={(e) => handleDragStart(e, op.id)}
              className={`p-3 rounded-lg shadow-md cursor-grab transition-all duration-100 ease-out
                ${op.type === 'high-priority' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}
                font-bold text-lg hover:scale-105 active:scale-95`}
            >
              {op.expression}
            </div>
          ))}
        </div>
      </div>

      <div className="flex space-x-4 w-full mb-6 relative">
        {/* Visual representation of priority levels background */}
        <div className="absolute inset-0 flex flex-col items-center justify-between pointer-events-none">
            <div className="bg-yellow-100 h-1/2 w-full flex items-center justify-center text-xs text-yellow-800 font-bold opacity-70 rounded-t-lg">HIGH PRIORITY (× ÷)</div>
            <div className="bg-blue-100 h-1/2 w-full flex items-center justify-center text-xs text-blue-800 font-bold opacity-70 rounded-b-lg">LOW PRIORITY (+ -)</div>
        </div>
        {robotSlots.map((slot) => {
          const showDropZone = draggedOperationId !== null && draggingOverSlotId === slot.id;
          
          // Logic for visual drop highlights
          let canVisuallyDrop = false;
          if (currentDraggedOp && !slot.isOccupied) { // Only highlight if slot is empty
            if (slot.id === 0) { // High priority slot
              canVisuallyDrop = slot.acceptsType(currentDraggedOp.type);
            } else if (slot.id === 1) { // Low priority slot
              const highPrioritySlot = robotSlots.find(s => s.id === 0);
              // Can visually drop to low priority if it accepts the type AND high priority slot is occupied
              canVisuallyDrop = slot.acceptsType(currentDraggedOp.type) && highPrioritySlot?.isOccupied === true;
            }
          }
          
          return (
            <div
              key={slot.id}
              className={`flex-1 p-4 rounded-xl border-2 border-dashed 
                ${showDropZone && canVisuallyDrop ? 'border-brand-primary bg-brand-secondary' : 'border-neutral-border bg-gray-100'}
                flex flex-col items-center justify-center min-h-[150px] relative transition-colors duration-200 z-10`}
              onDragOver={(e) => handleDragOver(e, slot.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, slot.id)}
            >
              <h4 className="font-bold text-neutral-text mb-2">{slot.title}</h4>
              {slot.operation ? (
                <>
                  <div className={`p-2 rounded-md ${slot.operation.type === 'high-priority' ? 'bg-yellow-50' : 'bg-blue-50'} font-bold text-neutral-text text-xl mb-1`}>
                    {slot.operation.expression}
                  </div>
                  <div className={`text-3xl font-extrabold ${slot.operation.type === 'high-priority' ? 'text-yellow-600' : 'text-blue-600'}`}>
                    = {slot.result}
                  </div>
                </>
              ) : (
                <p className="text-sm text-neutral-text_muted">Drag an operation here</p>
              )}
            </div>
          );
        })}
      </div>

      {feedback === 'incorrect' && incorrectDetail && (
        <div className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg shadow-inner text-sm animate-bounce-in">
          <h4 className="font-bold text-lg mb-2">Hold on! Priority Error.</h4>
          <p className="mb-3">{incorrectDetail}</p>
          <p className="mt-3 font-bold text-center">Remember: **M**ultiplication and **D**ivision (MD) come before **A**ddition and **S**ubtraction (AS).</p>
          <Button onClick={resetWidget} className="mt-4 bg-red-600 text-white shadow-red-700 active:shadow-red-800">Try Again</Button>
        </div>
      )}
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Perfect! You have mastered division priority.
        </div>
      )}
      {feedback === 'none' && !robotSlots[0].isOccupied && (
         <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full">
            Which operation has the highest priority here? Drag it to the correct robot.
        </div>
      )}
       {feedback === 'none' && robotSlots[0].isOccupied && !robotSlots[1].isOccupied && (
         <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full">
            Now that the high priority operation is done, what is the next step?
        </div>
      )}
    </div>
  );
};

export default PemdasDivSubPriorityWidget;