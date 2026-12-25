
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { GCDPrimeFactorsConfig, PrimeFactor } from '../types';
import Button from './Button';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

interface GCDPrimeFactorsWidgetProps extends GCDPrimeFactorsConfig {
  onCompletion: (isComplete: boolean) => void;
}

const GCDPrimeFactorsWidget: React.FC<GCDPrimeFactorsWidgetProps> = ({
  num1,
  num2,
  primeFactors1,
  primeFactors2,
  correctGCD,
  explanationText,
  onCompletion,
}) => {
  const [factors1, setFactors1] = useState<PrimeFactor[]>(() =>
    primeFactors1.map((f, i) => ({ value: f, id: `1-${i}` }))
  );
  const [factors2, setFactors2] = useState<PrimeFactor[]>(() =>
    primeFactors2.map((f, i) => ({ value: f, id: `2-${i}` }))
  );
  const [commonFactors, setCommonFactors] = useState<PrimeFactor[]>([]);
  const [draggedFactor, setDraggedFactor] = useState<PrimeFactor | null>(null);
  const [isDraggingOverCommon, setIsDraggingOverCommon] = useState(false);
  const [feedback, setFeedback] = useState<'none' | 'incorrect' | 'correct'>('none');
  const [message, setMessage] = useState<string>('');

  // Refs for each list of factors to avoid findDOMNode error
  const factor1Refs = useRef<Map<string, React.RefObject<HTMLDivElement>>>(new Map());
  const factor2Refs = useRef<Map<string, React.RefObject<HTMLDivElement>>>(new Map());

  // Helper to get or create a ref for an item
  const getFactorRef = useCallback((id: string, factorMap: React.MutableRefObject<Map<string, React.RefObject<HTMLDivElement>>>) => {
    if (!factorMap.current.has(id)) {
      factorMap.current.set(id, React.createRef<HTMLDivElement>());
    }
    return factorMap.current.get(id)!;
  }, []);

  // Cleanup old refs when factors change
  useEffect(() => {
    const currentFactor1Ids = new Set(factors1.map(f => f.id));
    const currentFactor2Ids = new Set(factors2.map(f => f.id));

    factor1Refs.current.forEach((_, id) => {
      if (!currentFactor1Ids.has(id)) {
        factor1Refs.current.delete(id);
      }
    });

    factor2Refs.current.forEach((_, id) => {
      if (!currentFactor2Ids.has(id)) {
        factor2Refs.current.delete(id);
      }
    });
  }, [factors1, factors2]);


  // Calculate current product of common factors
  const currentProduct = useMemo(() => {
    return commonFactors.reduce((acc, factor) => acc * factor.value, 1);
  }, [commonFactors]);

  // Check for completion
  useEffect(() => {
    if (feedback !== 'correct' && currentProduct === correctGCD && commonFactors.length > 0 &&
        primeFactors1.length - factors1.length === commonFactors.length &&
        primeFactors2.length - factors2.length === commonFactors.length) { // Ensure all *pairs* moved
      setFeedback('correct');
      setMessage(explanationText);
      onCompletion(true);
    } else if (commonFactors.length > 0 && currentProduct !== correctGCD) {
      setFeedback('none'); // Keep it neutral for intermediate correct moves
      setMessage(`Current product: ${currentProduct}. Keep finding common factors!`);
      onCompletion(false);
    } else {
      onCompletion(false);
      if (feedback === 'none' && commonFactors.length === 0) {
        setMessage('Drag common prime factors to the central area.');
      }
    }
  }, [currentProduct, correctGCD, commonFactors, onCompletion, explanationText, feedback, factors1.length, factors2.length, primeFactors1.length, primeFactors2.length]);


  const handleDragStart = (e: React.DragEvent, factor: PrimeFactor) => {
    e.dataTransfer.setData('text/plain', factor.id);
    setDraggedFactor(factor);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Allow drop
    setIsDraggingOverCommon(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    setIsDraggingOverCommon(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOverCommon(false);

    if (!draggedFactor) return;

    // Check if the dragged factor has a match in the *other* list
    let hasMatch = false;
    let matchingFactor: PrimeFactor | undefined;
    
    // Determine which list the dragged factor came from and check the other list
    const isFromFactors1 = draggedFactor.id.startsWith('1-');
    const otherList = isFromFactors1 ? factors2 : factors1;

    // Find if there's an available match in the other list
    matchingFactor = otherList.find(f => f.value === draggedFactor!.value);
    
    if (matchingFactor) {
      hasMatch = true;
    }

    if (hasMatch && draggedFactor) {
      // Remove from source lists (remove both the dragged factor and its matched pair)
      setFactors1(prev => prev.filter(f => f.id !== draggedFactor!.id && f.id !== matchingFactor!.id));
      setFactors2(prev => prev.filter(f => f.id !== draggedFactor!.id && f.id !== matchingFactor!.id));
      
      // Add one instance to common factors (as they represent a pair)
      setCommonFactors(prev => [...prev, { ...draggedFactor, id: `common-${draggedFactor.id}` }]);
      
      setFeedback('none'); // Reset feedback
      setDraggedFactor(null);
    } else {
      setFeedback('incorrect');
      setMessage(`The factor ${draggedFactor.value} does not have a common pair in the other number, or you've already moved its pair. Try again!`);
      setDraggedFactor(null);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-card shadow-lg border border-neutral-border w-full max-w-lg mx-auto">
      <h3 className="text-2xl font-extrabold text-neutral-text mb-4 text-center">
        GCD of {num1} and {num2} using Prime Factors
      </h3>

      <div className="flex justify-around w-full mb-8">
        <div className="flex flex-col items-center p-4 bg-blue-50 rounded-lg border border-blue-200 min-h-[150px] w-5/12">
          <p className="font-bold text-lg text-blue-800 mb-2">{num1} =</p>
          <div className="flex flex-wrap justify-center gap-2">
            <TransitionGroup component={null}>
            {factors1.map((factor) => {
              const nodeRef = getFactorRef(factor.id, factor1Refs); // Get or create ref
              return (
                <CSSTransition
                  key={factor.id}
                  nodeRef={nodeRef} // Pass the ref here
                  timeout={300}
                  classNames="factor-item"
                >
                  <div
                    ref={nodeRef as React.Ref<HTMLDivElement>} // Assign the ref to the actual DOM node
                    draggable={true}
                    onDragStart={(e) => handleDragStart(e, factor)}
                    className="factor-item px-3 py-1 bg-blue-200 text-blue-900 rounded-full font-semibold cursor-grab hover:bg-blue-300 transition-colors shadow-sm"
                  >
                    {factor.value}
                  </div>
                </CSSTransition>
              );
            })}
            </TransitionGroup>
          </div>
        </div>

        <div className="flex flex-col items-center p-4 bg-red-50 rounded-lg border border-red-200 min-h-[150px] w-5/12">
          <p className="font-bold text-lg text-red-800 mb-2">{num2} =</p>
          <div className="flex flex-wrap justify-center gap-2">
            <TransitionGroup component={null}>
            {factors2.map((factor) => {
              const nodeRef = getFactorRef(factor.id, factor2Refs); // Get or create ref
              return (
                <CSSTransition
                  key={factor.id}
                  nodeRef={nodeRef} // Pass the ref here
                  timeout={300}
                  classNames="factor-item"
                >
                  <div
                    ref={nodeRef as React.Ref<HTMLDivElement>} // Assign the ref to the actual DOM node
                    draggable={true}
                    onDragStart={(e) => handleDragStart(e, factor)}
                    className="factor-item px-3 py-1 bg-red-200 text-red-900 rounded-full font-semibold cursor-grab hover:bg-red-300 transition-colors shadow-sm"
                  >
                    {factor.value}
                  </div>
                </CSSTransition>
              );
            })}
            </TransitionGroup>
          </div>
        </div>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`w-full p-6 mt-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center min-h-[150px] transition-colors duration-200
          ${isDraggingOverCommon ? 'border-brand-primary bg-brand-secondary' : 'border-neutral-border bg-gray-100'}`}
      >
        <p className="font-bold text-xl text-neutral-text mb-3">Common Factors:</p>
        <div className="flex flex-wrap justify-center gap-2 min-h-[40px]">
          {commonFactors.length > 0 ? (
            commonFactors.map((factor, index) => (
              <span key={factor.id} className="px-3 py-1 bg-green-200 text-green-900 rounded-full font-semibold">
                {factor.value}
              </span>
            ))
          ) : (
            <p className="text-sm text-neutral-text_muted">Drag common factors here</p>
          )}
        </div>
        {commonFactors.length > 0 && (
          <p className="mt-3 text-2xl font-bold text-brand-primary">Product: {currentProduct}</p>
        )}
      </div>

      {feedback === 'incorrect' && message && (
        <div className="mt-4 p-3 bg-red-50 text-red-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'none' && message && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm font-semibold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
      {feedback === 'correct' && (
        <div className="mt-4 p-3 bg-green-50 text-green-800 rounded-lg text-sm font-bold text-center w-full animate-bounce-in">
          {message}
        </div>
      )}
    </div>
  );
};

export default GCDPrimeFactorsWidget;