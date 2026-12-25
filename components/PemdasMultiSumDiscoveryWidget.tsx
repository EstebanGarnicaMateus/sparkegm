
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PemdasMultiSumDiscoveryConfig } from '../types';
import Button from './Button';

interface PemdasMultiSumDiscoveryWidgetProps extends PemdasMultiSumDiscoveryConfig {
  onCompletion: (isComplete: boolean) => void;
}

interface OperationCard {
  id: string;
  expression: string; // e.g., "3 + 2"
  result: number;
  remainingExpression?: string; // e.g., "5 × 4"
  isCorrectStart?: boolean; // Indicates if this is the PEMDAS-correct first operation
}

interface StepSlot {
  id: number;
  title: string;
  operation?: OperationCard;
  result?: number;
}

const PemdasMultiSumDiscoveryWidget: React.FC<PemdasMultiSumDiscoveryWidgetProps> = ({
  expressionComponents,
  correctAnswer,
  onCompletion,
}) => {
  const [currentExpressionDisplay, setCurrentExpressionDisplay] = useState(expressionComponents.join(' '));
  const [availableOperations, setAvailableOperations] = useState<OperationCard[]>([]);
  const [stepSlots, setStepSlots] = useState<StepSlot[]>([
    { id: 0, title: 'First Step' },
    { id: 1, title: 'Second Step' },
  ]);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [incorrectDetail, setIncorrectDetail] = useState<string | null>(null);
  const [draggedOperationId, setDraggedOperationId] = useState<string | null>(null);
  const [draggingOverSlot, setDraggingOverSlot] = useState<number | null>(null);

  // Initial setup for operations for the first step
  useEffect(() => {
    // Only generate initial operations if not already set or if explicitly reset
    if (availableOperations.length === 0 && stepSlots[0].operation === undefined && feedback === 'none') {
      const ops: OperationCard[] = [
        { id: 'op-1-add', expression: '3 + 2', result: 5, remainingExpression: '5 × 4', isCorrectStart: false },
        { id: 'op-1-mul', expression: '2 × 4', result: 8, remainingExpression: '3 + 8', isCorrectStart: true },
      ];
      setAvailableOperations(ops);
    }
  }, [availableOperations, stepSlots, feedback]);

  // Effect to check overall completion
  useEffect(() => {
    if (stepSlots[1].result !== undefined) {
      if (stepSlots[1].result === correctAnswer) {
        setFeedback('correct');
        onCompletion(true);
      } else {
        setFeedback('incorrect');
        setIncorrectDetail(
          `The final result of ${stepSlots[1].result} is incorrect. Remember that multiplication has **PRIORITY** over addition. Try doing it first.`
        );
        onCompletion(false);
      }
    } else {
      onCompletion(false);
    }
  }, [stepSlots, correctAnswer, onCompletion]);

  const handleDragStart = useCallback((e: React.DragEvent, operationId: string) => {
    setDraggedOperationId(operationId);
    e.dataTransfer.setData('text/plain', operationId);
    e.dataTransfer.effectAllowed = "move"; // Indicate that the item can be moved
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, slotIndex: number) => {
    e.preventDefault(); // Crucial to allow dropping
    setDraggingOverSlot(slotIndex);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDraggingOverSlot(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, slotIndex: number) => {
    e.preventDefault();
    setDraggingOverSlot(null);

    const droppedOperationId = e.dataTransfer.getData('text/plain'); // Get ID from dataTransfer
    if (!droppedOperationId) return;

    const droppedOperation = availableOperations.find(op => op.id === droppedOperationId);
    if (!droppedOperation) return;

    // Determine if a drop is logically allowed in this slot
    let isValidDrop = false;
    if (slotIndex === 0 && !stepSlots[0].operation && droppedOperation.id.startsWith('op-1')) {
        isValidDrop = true;
    } else if (slotIndex === 1 && stepSlots[0].operation && !stepSlots[1].operation && droppedOperation.id.startsWith('op-2')) {
        isValidDrop = true;
    }

    if (!isValidDrop) {
        setFeedback('incorrect');
        // Provide specific feedback for why it's not a valid drop
        if (stepSlots[slotIndex].operation) {
            setIncorrectDetail("This step is already completed! Reset to try again.");
        } else if (slotIndex === 0 && !droppedOperation.id.startsWith('op-1')) {
            setIncorrectDetail("You can only start with one of the initial operations.");
        } else if (slotIndex === 1 && !stepSlots[0].operation) {
            setIncorrectDetail("You must complete the 'First Step' before attempting the 'Second Step'.");
        } else if (slotIndex === 1 && droppedOperation.id.startsWith('op-1')) {
            setIncorrectDetail("This operation has already been performed or is not the next logical step. You must use the result of the first step.");
        } else if (slotIndex === 1 && droppedOperation.id.startsWith('op-2')) {
          // This case should theoretically be covered by isValidDrop=true, but as a fallback
          setIncorrectDetail("Incorrect operation for the second step.");
        } else {
            setIncorrectDetail("Invalid drag for this step.");
        }
        return; // Exit if not a valid drop
    }

    const newStepSlots = [...stepSlots];
    newStepSlots[slotIndex].operation = droppedOperation;
    newStepSlots[slotIndex].result = droppedOperation.result;

    setStepSlots(newStepSlots);

    // Update available operations based on current step
    if (slotIndex === 0) {
        // After first step, generate the next operation and make it available
        const nextOpIdPrefix = 'op-2-';
        let nextOperation: OperationCard;

        if (!droppedOperation.isCorrectStart) { // If addition was chosen first (incorrect path start)
            nextOperation = {
                id: nextOpIdPrefix + 'mul-incorrect',
                expression: droppedOperation.remainingExpression || 'Error: 5 × 4', // "5 × 4"
                result: (droppedOperation.result || 0) * 4, // 5 * 4 = 20
                isCorrectStart: false,
            };
            setFeedback('incorrect');
            setIncorrectDetail(`Addition (${droppedOperation.expression}) was performed before multiplication. Multiplication has **PRIORITY**!`);
        } else { // If multiplication was chosen first (correct path start)
            nextOperation = {
                id: nextOpIdPrefix + 'add-correct',
                expression: droppedOperation.remainingExpression || 'Error: 3 + 8', // "3 + 8"
                result: 3 + (droppedOperation.result || 0), // 3 + 8 = 11
                isCorrectStart: true,
            };
            setFeedback('none'); // Clear any previous feedback if correct choice is made
            setIncorrectDetail(null);
        }
        setAvailableOperations([nextOperation]); // Only this next operation is available now
        setCurrentExpressionDisplay(nextOperation.expression); // Update for display
    } else if (slotIndex === 1) { // Second step is completed
        setAvailableOperations([]); // No more operations needed
        // The overall completion check is handled by the useEffect above
    }
    
    setDraggedOperationId(null); // Clear dragged ID after successful drop
  }, [availableOperations, stepSlots, setCurrentExpressionDisplay, setFeedback, setIncorrectDetail]);

  const resetWidget = useCallback(() => {
    setCurrentExpressionDisplay(expressionComponents.join(' '));
    setAvailableOperations([
      { id: 'op-1-add', expression: '3 + 2', result: 5, remainingExpression: '5 × 4', isCorrectStart: false },
      { id: 'op-1-mul', expression: '2 × 4', result: 8, remainingExpression: '3 + 8', isCorrectStart: true },
    ]);
    setStepSlots([
      { id: 0, title: 'First Step' },
      { id: 1, title: 'Second Step' },
    ]);
    setFeedback('none');
    setIncorrectDetail(null);
    setDraggedOperationId(null);
    setDraggingOverSlot(null);
  }, [expressionComponents]);

  const renderComparativeFeedback = () => (
    <div className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg shadow-inner text-sm animate-bounce-in">
      <h4 className="font-bold text-lg mb-2">Priority Error!</h4>
      <p className="mb-3">{incorrectDetail}</p>
      <div className="flex justify-around items-center text-center">
        <div className="flex-1 border-r border-red-200 pr-2">
          <p className="text-red-600 font-bold mb-1">Your Path (Incorrect):</p>
          <p>3 + 2 = 5</p>
          <p>5 × 4 = <span className="text-red-800 text-xl font-bold line-through">20</span></p>
        </div>
        <div className="flex-1 pl-2">
          <p className="text-green-600 font-bold mb-1">The Correct Path:</p>
          <p>2 × 4 = 8</p>
          <p>3 + 8 = <span className="text-green-600 text-xl font-bold">11</span></p>
        </div>
      </div>
      <p className="mt-3 font-bold text-center">Multiplication has **PRIORITY** over addition.</p>
      <Button onClick={resetWidget} className="mt-4 bg-red-600 text-white shadow-red-700 active:shadow-red-800">Try Again</Button>
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4">
        Solve: <span className="text-brand-primary">{expressionComponents.join(' ')}</span>
        {stepSlots[0].operation && <p className="text-xl text-neutral-text_muted mt-2">Current Step: <span className="text-blue-600">{currentExpressionDisplay}</span></p>}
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
                ${op.isCorrectStart ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                font-bold text-lg hover:scale-105 active:scale-95`}
            >
              {op.expression}
            </div>
          ))}
        </div>
      </div>

      <div className="flex space-x-4 w-full mb-6">
        {stepSlots.map((slot) => {
          const showDropZone = draggedOperationId !== null && draggingOverSlot === slot.id;
          const currentDraggedOp = availableOperations.find(op => op.id === draggedOperationId);

          // Determine if a drop is logically allowed for visual styling (not for blocking drop)
          let canVisuallyDrop = false;
          if (currentDraggedOp && !slot.operation) { // If there's a dragged op and slot is empty
            if (slot.id === 0 && currentDraggedOp.id.startsWith('op-1')) {
                canVisuallyDrop = true;
            } else if (slot.id === 1 && stepSlots[0].operation && currentDraggedOp.id.startsWith('op-2')) {
                canVisuallyDrop = true;
            }
          }

          return (
            <div
              key={slot.id}
              className={`flex-1 p-4 rounded-xl border-2 border-dashed 
                ${showDropZone && canVisuallyDrop ? 'border-brand-primary bg-brand-secondary' : 'border-neutral-border bg-gray-100'}
                flex flex-col items-center justify-center min-h-[120px] relative transition-colors duration-200`}
              onDragOver={(e) => handleDragOver(e, slot.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, slot.id)} // Always call handleDrop
            >
              <h4 className="font-bold text-neutral-text mb-2">{slot.title}</h4>
              {slot.operation ? (
                <>
                  <div className={`p-2 rounded-md ${slot.operation.isCorrectStart ? 'bg-green-50' : 'bg-blue-50'} font-bold text-neutral-text text-xl mb-1`}>
                    {slot.operation.expression}
                  </div>
                  <div className={`text-3xl font-extrabold ${slot.operation.isCorrectStart ? 'text-brand-primary' : 'text-blue-600'}`}>
                    = {slot.result}
                  </div>
                </>
              ) : (
                <p className="text-sm text-neutral-text_muted">{slot.id === 0 ? "Drag an operation here" : "Awaiting first step..."}</p>
              )}
            </div>
          );
        })}
      </div>

      {feedback === 'incorrect' && incorrectDetail && renderComparativeFeedback()}
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          Great! You've followed the correct order of operations.
        </div>
      )}
      {feedback === 'none' && stepSlots[0].operation === undefined && (
         <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full">
            Drag the first operation to the "First Step".
        </div>
      )}
       {feedback === 'none' && stepSlots[0].operation !== undefined && stepSlots[1].operation === undefined && (
         <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full">
            Now complete the "Second Step" with the remaining operation.
        </div>
      )}
    </div>
  );
};

export default PemdasMultiSumDiscoveryWidget;