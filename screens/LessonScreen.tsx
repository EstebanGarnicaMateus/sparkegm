
import React, { useState } from 'react';
import { Lesson, QuizStep, InteractiveStep, CompoundSliderConfig, IdentifyFakeConfig, LinkedProportionConfig, SliderInputConfig, ProportionEquationConfig, GridAreaPerimeterDiscoveryConfig, AreaPerimeterVariationConfig, PerimeterAreaOptimizationConfig, SimpleReflectionPointConfig, ShapeReflectionConfig, ArbitraryLineReflectionConfig, ArbitraryLineShapeReflectionConfig, DiagonalReflectionConfig, ObliqueLineReflectionConfig, GridAreaPerimeterHolesConfig, FixedAreaPerimeterDiscoveryConfig, PerimeterOptimizationConfig, PemdasMultiSumDiscoveryConfig, PemdasDivSubPriorityConfig, PemdasParenthesesDiscoveryConfig, PemdasExponentsPriorityConfig, PemdasComplexParenthesesConfig, GCDBasicObjectsConfig, GCDThreeSetsConfig, GCDLargerNumbersConfig, GCDPrimeFactorsConfig, GCDExponentsConfig, GCDEuclideanAlgorithmConfig } from '../types';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';
import FeedbackSheet from '../components/FeedbackSheet';
import { CloseIcon } from '../components/Icons';
import MachineWidget from '../components/MachineWidget';
import ComparisonTableWidget from '../components/ComparisonTableWidget';
import CompoundSliderWidget from '../components/CompoundSliderWidget';
import IdentifyFakeWidget from '../components/IdentifyFakeWidget';
import LinkedProportionWidget from '../components/LinkedProportionWidget';
import SliderInputWidget from '../components/SliderInputWidget';
import ProportionEquationWidget from '../components/ProportionEquationWidget';
import GridAreaPerimeterDiscoveryWidget from '../components/GridAreaPerimeterDiscoveryWidget';
import AreaPerimeterVariationWidget from '../components/AreaPerimeterVariationWidget';
import PerimeterAreaOptimizationWidget from '../components/PerimeterAreaOptimizationWidget';
import SimpleReflectionPointWidget from '../components/SimpleReflectionPointWidget';
import ShapeReflectionYAxisWidget from '../components/ShapeReflectionYAxisWidget';
import ArbitraryLineReflectionWidget from '../components/ArbitraryLineReflectionWidget';
import ArbitraryLineShapeReflectionWidget from '../components/ArbitraryLineShapeReflectionWidget';
import DiagonalReflectionWidget from '../components/DiagonalReflectionWidget';
import ObliqueLineReflectionWidget from '../components/ObliqueLineReflectionWidget';
import GridAreaPerimeterHolesWidget from '../components/GridAreaPerimeterHolesWidget';
import FixedAreaPerimeterDiscoveryWidget from '../components/FixedAreaPerimeterDiscoveryWidget';
import PerimeterOptimizationWidget from '../components/PerimeterOptimizationWidget';
import PemdasMultiSumDiscoveryWidget from '../components/PemdasMultiSumDiscoveryWidget';
import PemdasDivSubPriorityWidget from '../components/PemdasDivSubPriorityWidget';
import PemdasParenthesesDiscoveryWidget from '../components/PemdasParenthesesDiscoveryWidget';
import PemdasExponentsPriorityWidget from '../components/PemdasExponentsPriorityWidget';
import PemdasComplexParenthesesWidget from '../components/PemdasComplexParenthesesWidget';
import GCDBasicObjectsWidget from '../components/GCDBasicObjectsWidget'; 
import GCDThreeSetsWidget from '../components/GCDThreeSetsWidget';       
import GCDLargerNumbersWidget from '../components/GCDLargerNumbersWidget'; 
import GCDPrimeFactorsWidget from '../components/GCDPrimeFactorsWidget'; // New import
import GCDExponentsWidget from '../components/GCDExponentsWidget';     // New import
import GCDEuclideanAlgorithmWidget from '../components/GCDEuclideanAlgorithmWidget'; // New import


interface LessonScreenProps {
  lesson: Lesson;
  onComplete: (xp: number) => void;
  onExit: () => void;
}

const LessonScreen: React.FC<LessonScreenProps> = ({ lesson, onComplete, onExit }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [numericValue, setNumericValue] = useState<string>('');
  const [comparisonSelection, setComparisonSelection] = useState<'A' | 'B' | null>(null);
  const [compoundSlidersInteracted, setCompoundSlidersInteracted] = useState(false);
  const [fakeTableSelection, setFakeTableSelection] = useState<string | null>(null);
  const [discoveryCompleted, setDiscoveryCompleted] = useState(false);
  const [sliderInputAnswer, setSliderInputAnswer] = useState<string>('');
  const [proportionEquationAnswer, setProportionEquationAnswer] = useState<string>('');
  const [linkedProportionChallengeAnswer, setLinkedProportionChallengeAnswer] = useState<string>('');
  const [gridAreaPerimeterCompleted, setGridAreaPerimeterCompleted] = useState(false);
  const [areaPerimeterVariationCompleted, setAreaPerimeterVariationCompleted] = useState(false);
  const [perimeterAreaOptimizationCompleted, setPerimeterAreaOptimizationCompleted] = useState(false);
  const [simpleReflectionCompleted, setSimpleReflectionCompleted] = useState(false); 
  const [shapeReflectionCompleted, setShapeReflectionCompleted] = useState(false); 
  const [arbitraryLineReflectionCompleted, setArbitraryLineReflectionCompleted] = useState(false);
  const [arbitraryLineShapeReflectionCompleted, setArbitraryLineShapeReflectionCompleted] = useState(false);
  const [diagonalReflectionCompleted, setDiagonalReflectionCompleted] = useState(false);
  const [obliqueLineReflectionCompleted, setObliqueLineReflectionCompleted] = useState(false);
  // New states for new geometry widgets
  const [gridAreaPerimeterHolesCompleted, setGridAreaPerimeterHolesCompleted] = useState(false);
  const [fixedAreaPerimeterDiscoveryCompleted, setFixedAreaPerimeterDiscoveryCompleted] = useState(false);
  const [perimeterOptimizationCompleted, setPerimeterOptimizationCompleted] = useState(false);
  // New states for PEMDAS widgets
  const [pemdasMultiSumDiscoveryCompleted, setPemdasMultiSumDiscoveryCompleted] = useState(false);
  const [pemdasDivSubPriorityCompleted, setPemdasDivSubPriorityCompleted] = useState(false);
  // New states for PEMDAS Level 3, 4, 5
  const [pemdasParenthesesDiscoveryCompleted, setPemdasParenthesesDiscoveryCompleted] = useState(false);
  const [pemdasExponentsPriorityCompleted, setPemdasExponentsPriorityCompleted] = useState(false);
  const [pemdasComplexParenthesesCompleted, setPemdasComplexParenthesesCompleted] = useState(false);
  // New states for GCD widgets
  const [gcdBasicObjectsCompleted, setGcdBasicObjectsCompleted] = useState(false);
  const [gcdThreeSetsCompleted, setGcdThreeSetsCompleted] = useState(false);
  const [gcdLargerNumbersCompleted, setGcdLargerNumbersCompleted] = useState(false);
  const [gcdPrimeFactorsCompleted, setGcdPrimeFactorsCompleted] = useState(false); // New state
  const [gcdExponentsCompleted, setGcdExponentsCompleted] = useState(false);       // New state
  const [gcdEuclideanAlgorithmCompleted, setGcdEuclideanAlgorithmCompleted] = useState(false); // New state


  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const currentStep = lesson.steps[stepIndex];

  const handleCheck = () => {
    let correct = false;
    let explanation = '';

    if (currentStep.type === 'quiz') {
      correct = currentStep.correctOptionId === selectedOptionId;
      explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
      setIsCorrect(correct);
      setShowFeedback(true);
    } else if (currentStep.type === 'interactive') {
      switch (currentStep.widgetId) {
        case 'numeric-inversion':
        case 'proportion-discovery':
        case 'decimal-calculator':
          correct = parseFloat(numericValue) === currentStep.correctAnswer;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'comparison-table':
          correct = comparisonSelection === currentStep.correctAnswer;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'compound-sliders':
          correct = compoundSlidersInteracted;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'identify-fake':
          correct = fakeTableSelection === currentStep.correctAnswer;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'linked-proportions':
          correct = parseFloat(linkedProportionChallengeAnswer) === currentStep.correctAnswer;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'slider-input':
          correct = parseFloat(sliderInputAnswer) === currentStep.correctAnswer;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'proportion-equation':
          correct = parseFloat(proportionEquationAnswer) === currentStep.correctAnswer;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'machine-discovery':
          correct = discoveryCompleted;
          explanation = currentStep.explanation || (correct ? 'Excellent!' : 'Try again.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'grid-area-perimeter-discovery':
          correct = gridAreaPerimeterCompleted;
          explanation = currentStep.explanation || (correct ? 'Excellent! You have built a figure with the correct area and perimeter.' : 'Keep trying, your figure does not meet the requirements.');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'area-perimeter-variation':
          correct = areaPerimeterVariationCompleted;
          explanation = currentStep.explanation || (correct ? 'Congratulations! You have found enough shapes with different perimeters.' : 'You have not found enough different perimeters yet. Keep exploring!');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'perimeter-area-optimization':
          correct = perimeterAreaOptimizationCompleted;
          explanation = currentStep.explanation || (correct ? 'Congratulations! You have discovered the optimal shape.' : 'You have not reached the optimal solution yet. Keep exploring!');
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'simple-reflection-point':
          correct = simpleReflectionCompleted;
          explanation = currentStep.explanation || 'Correct!';
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'shape-reflection-y-axis':
          correct = shapeReflectionCompleted;
          explanation = currentStep.explanation || 'Correct!';
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'arbitrary-line-reflection':
          correct = arbitraryLineReflectionCompleted;
          explanation = currentStep.explanation || 'Correct!';
          setIsCorrect(correct);
          setShowFeedback(true);
          break;
        case 'arbitrary-line-shape-reflection':
            correct = arbitraryLineShapeReflectionCompleted;
            explanation = currentStep.explanation || 'Correct!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'diagonal-reflection':
            correct = diagonalReflectionCompleted;
            explanation = currentStep.explanation || 'Correct!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'oblique-line-reflection':
            correct = obliqueLineReflectionCompleted;
            explanation = currentStep.explanation || 'Correct!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'grid-area-perimeter-holes':
            correct = gridAreaPerimeterHolesCompleted;
            explanation = currentStep.explanation || 'You did it!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'fixed-area-perimeter-discovery':
            correct = fixedAreaPerimeterDiscoveryCompleted;
            explanation = currentStep.explanation || 'All shapes found!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'perimeter-optimization':
            correct = perimeterOptimizationCompleted;
            explanation = currentStep.explanation || 'Optimal perimeter found!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'pemdas-multi-sum-discovery':
            correct = pemdasMultiSumDiscoveryCompleted;
            explanation = currentStep.explanation || 'Great! You followed the correct order of operations.';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'pemdas-div-sub-priority':
            correct = pemdasDivSubPriorityCompleted;
            explanation = currentStep.explanation || 'Perfect! You have mastered division priority.';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'pemdas-parentheses-discovery': // PEMDAS Level 3
            correct = pemdasParenthesesDiscoveryCompleted;
            explanation = currentStep.explanation || 'Great! You have solved the parentheses correctly.';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'pemdas-exponents-priority': // PEMDAS Level 4
            correct = pemdasExponentsPriorityCompleted;
            explanation = currentStep.explanation || 'Excellent! You have mastered exponents.';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'pemdas-complex-parentheses': // PEMDAS Level 5
            correct = pemdasComplexParenthesesCompleted;
            explanation = currentStep.explanation || 'Impressive! You have solved complex parentheses.';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'gcd-basic-objects': // New GCD Level 1
            correct = gcdBasicObjectsCompleted;
            explanation = currentStep.explanation || 'You found the GCD!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'gcd-three-sets': // New GCD Level 2
            correct = gcdThreeSetsCompleted;
            explanation = currentStep.explanation || 'You found the GCD for three sets!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'gcd-larger-numbers': // New GCD Level 3
            correct = gcdLargerNumbersCompleted;
            explanation = currentStep.explanation || 'You mastered finding GCD for larger numbers!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'gcd-prime-factors': // New GCD Level 4
            correct = gcdPrimeFactorsCompleted;
            explanation = currentStep.explanation || 'You have successfully used prime factors to find the GCD!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'gcd-exponents': // New GCD Level 5
            correct = gcdExponentsCompleted;
            explanation = currentStep.explanation || 'You have successfully used exponents in prime factorization to find the GCD!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'gcd-euclidean-algorithm': // New GCD Level 6 & 7
            correct = gcdEuclideanAlgorithmCompleted;
            explanation = currentStep.explanation || 'You have mastered the Euclidean Algorithm!';
            setIsCorrect(correct);
            setShowFeedback(true);
            break;
        case 'slider-machine':
          goToNextStep();
          return;
        default:
          goToNextStep();
          return;
      }
    } else {
      goToNextStep();
      return;
    }
  };

  const goToNextStep = () => {
    setShowFeedback(false);
    setSelectedOptionId(null);
    setNumericValue('');
    setComparisonSelection(null);
    setCompoundSlidersInteracted(false);
    setFakeTableSelection(null);
    setDiscoveryCompleted(false);
    setSliderInputAnswer('');
    setProportionEquationAnswer('');
    setLinkedProportionChallengeAnswer('');
    setGridAreaPerimeterCompleted(false);
    setAreaPerimeterVariationCompleted(false);
    setPerimeterAreaOptimizationCompleted(false);
    setSimpleReflectionCompleted(false); 
    setShapeReflectionCompleted(false); 
    setArbitraryLineReflectionCompleted(false);
    setArbitraryLineShapeReflectionCompleted(false);
    setDiagonalReflectionCompleted(false);
    setObliqueLineReflectionCompleted(false);
    // Reset new states for geometry
    setGridAreaPerimeterHolesCompleted(false);
    setFixedAreaPerimeterDiscoveryCompleted(false);
    setPerimeterOptimizationCompleted(false);
    // Reset PEMDAS states
    setPemdasMultiSumDiscoveryCompleted(false);
    setPemdasDivSubPriorityCompleted(false);
    setPemdasParenthesesDiscoveryCompleted(false);
    setPemdasExponentsPriorityCompleted(false);
    setPemdasComplexParenthesesCompleted(false);
    // Reset GCD states
    setGcdBasicObjectsCompleted(false);
    setGcdThreeSetsCompleted(false);
    setGcdLargerNumbersCompleted(false);
    setGcdPrimeFactorsCompleted(false); // New state reset
    setGcdExponentsCompleted(false);     // New state reset
    setGcdEuclideanAlgorithmCompleted(false); // New state reset


    if (isCorrect) {
      if (stepIndex < lesson.steps.length - 1) {
        setStepIndex(stepIndex + 1);
      } else {
        onComplete(lesson.xp);
      }
    }
  };

  const renderWidget = (step: InteractiveStep) => {
    switch (step.widgetId) {
      case 'machine-discovery':
        return <MachineWidget type="discovery" ratio={step.config.ratio} initialItems={step.config.initialItems} onCompletion={() => setDiscoveryCompleted(true)} />;
      case 'slider-machine':
        return <MachineWidget type="slider" ratio={step.config.ratio} max={step.config.max} />;
      case 'numeric-inversion':
      case 'proportion-discovery':
      case 'decimal-calculator':
        return (
          <div className="flex flex-col items-center space-y-6">
            <div className="p-8 bg-brand-secondary rounded-2xl border-2 border-neutral-border w-full text-center">
              <span className="text-4xl">🧮</span>
              <p className="mt-4 text-neutral-text_muted font-medium">Enter your answer:</p>
              <input 
                type="number" 
                value={numericValue}
                onChange={(e) => setNumericValue(e.target.value)}
                className="mt-4 text-4xl font-bold text-center w-32 border-b-4 border-brand-primary focus:outline-none bg-transparent"
                placeholder="0"
                aria-label="Enter your numerical answer"
              />
            </div>
          </div>
        );
      case 'comparison-table':
        return (
          <ComparisonTableWidget 
            machineA={step.config.machineA} 
            machineB={step.config.machineB} 
            onSelect={setComparisonSelection}
            currentSelection={comparisonSelection}
          />
        );
      case 'compound-sliders':
        const compoundConfig = step.config as CompoundSliderConfig;
        return (
          <CompoundSliderWidget
            input1Name={compoundConfig.input1Name}
            input1Emoji={compoundConfig.input1Emoji}
            input1Max={compoundConfig.input1Max}
            input1Ratio={compoundConfig.input1Ratio}
            input2Name={compoundConfig.input2Name}
            input2Emoji={compoundConfig.input2Emoji}
            input2Max={compoundConfig.input2Max}
            input2Ratio={compoundConfig.input2Ratio}
            baseOutput={compoundConfig.baseOutput}
            outputEmoji={compoundConfig.outputEmoji}
            onInteract={() => setCompoundSlidersInteracted(true)}
          />
        );
      case 'identify-fake':
        const identifyFakeConfig = step.config as IdentifyFakeConfig;
        return (
          <IdentifyFakeWidget
            tables={identifyFakeConfig.tables}
            onSelect={setFakeTableSelection}
            currentSelection={fakeTableSelection}
          />
        );
      case 'linked-proportions':
        const linkedConfig = step.config as LinkedProportionConfig;
        return (
          <LinkedProportionWidget
            {...linkedConfig}
            onUpdateChallengeInput={setLinkedProportionChallengeAnswer}
            challengeInput={linkedProportionChallengeAnswer}
          />
        );
      case 'slider-input':
        const sliderInputConfig = step.config as SliderInputConfig;
        return (
          <SliderInputWidget
            ratio={sliderInputConfig.ratio}
            sliderMax={sliderInputConfig.sliderMax}
            promptInput={sliderInputConfig.promptInput}
            outputEmoji={sliderInputConfig.outputEmoji}
            onUpdateNumericInput={setSliderInputAnswer}
            numericInput={sliderInputAnswer}
          />
        );
      case 'proportion-equation':
        const proportionEquationConfig = step.config as ProportionEquationConfig;
        return (
          <ProportionEquationWidget
            equationLatex={proportionEquationConfig.equationLatex}
            variable={proportionEquationConfig.variable}
            onUpdateVariableInput={setProportionEquationAnswer}
            variableInput={proportionEquationAnswer}
          />
        );
      case 'machine-discovery':
        return (
          <MachineWidget
            type="discovery"
            ratio={step.config.ratio}
            initialItems={step.config.initialItems}
            onCompletion={() => setDiscoveryCompleted(true)}
          />
        );
      case 'grid-area-perimeter-discovery':
        const gridAreaPerimeterConfig = step.config as GridAreaPerimeterDiscoveryConfig;
        return (
          <GridAreaPerimeterDiscoveryWidget
            gridSize={gridAreaPerimeterConfig.gridSize}
            initialSquares={gridAreaPerimeterConfig.initialSquares}
            targetArea={gridAreaPerimeterConfig.targetArea}
            targetPerimeter={gridAreaPerimeterConfig.targetPerimeter}
            onCompletion={setGridAreaPerimeterCompleted}
          />
        );
      case 'area-perimeter-variation':
        const areaPerimeterConfig = step.config as AreaPerimeterVariationConfig;
        return (
          <AreaPerimeterVariationWidget
            gridSize={areaPerimeterConfig.gridSize}
            fixedArea={areaPerimeterConfig.fixedArea}
            minPerimetersRequired={areaPerimeterConfig.minPerimetersRequired}
            explanationPerimeters={areaPerimeterConfig.explanationPerimeters}
            onCompletion={setAreaPerimeterVariationCompleted}
            explanation={step.explanation}
          />
        );
      case 'perimeter-area-optimization':
        const perimeterAreaOptConfig = step.config as PerimeterAreaOptimizationConfig;
        return (
          <PerimeterAreaOptimizationWidget
            gridSize={perimeterAreaOptConfig.gridSize}
            fixedPerimeter={perimeterAreaOptConfig.fixedPerimeter}
            initialSquaresToPlace={perimeterAreaOptConfig.initialSquaresToPlace}
            areaChallenges={perimeterAreaOptConfig.areaChallenges}
            optimalArea={perimeterAreaOptConfig.optimalArea}
            onCompletion={setPerimeterAreaOptimizationCompleted}
            explanation={step.explanation}
          />
        );
       case 'simple-reflection-point':
        const simpleReflectionConfig = step.config as SimpleReflectionPointConfig;
        return (
          <SimpleReflectionPointWidget
            {...simpleReflectionConfig}
            onCompletion={setSimpleReflectionCompleted}
          />
        );
      case 'shape-reflection-y-axis':
        const shapeReflectionConfig = step.config as ShapeReflectionConfig;
        return (
          <ShapeReflectionYAxisWidget
            {...shapeReflectionConfig}
            onCompletion={setShapeReflectionCompleted}
          />
        );
      case 'arbitrary-line-reflection':
        const arbitraryLineConfig = step.config as ArbitraryLineReflectionConfig;
        return (
          <ArbitraryLineReflectionWidget
            {...arbitraryLineConfig}
            onCompletion={setArbitraryLineReflectionCompleted}
          />
        );
      case 'arbitrary-line-shape-reflection':
        const arbitraryShapeConfig = step.config as ArbitraryLineShapeReflectionConfig;
        return (
          <ArbitraryLineShapeReflectionWidget
            {...arbitraryShapeConfig}
            onCompletion={setArbitraryLineShapeReflectionCompleted}
          />
        );
      case 'diagonal-reflection':
        const diagonalConfig = step.config as DiagonalReflectionConfig;
        return (
          <DiagonalReflectionWidget
            {...diagonalConfig}
            onCompletion={setDiagonalReflectionCompleted}
          />
        );
      case 'oblique-line-reflection':
        const obliqueConfig = step.config as ObliqueLineReflectionConfig;
        return (
          <ObliqueLineReflectionWidget
            {...obliqueConfig}
            onCompletion={setObliqueLineReflectionCompleted}
          />
        );
      case 'grid-area-perimeter-holes':
        const holesConfig = step.config as GridAreaPerimeterHolesConfig;
        return (
          <GridAreaPerimeterHolesWidget
            gridSize={holesConfig.gridSize}
            initialSquares={holesConfig.initialSquares}
            targetArea={holesConfig.targetArea}
            targetPerimeter={holesConfig.targetPerimeter}
            minHolesRequired={holesConfig.minHolesRequired}
            onCompletion={setGridAreaPerimeterHolesCompleted}
          />
        );
      case 'fixed-area-perimeter-discovery':
        const fixedDiscoveryConfig = step.config as FixedAreaPerimeterDiscoveryConfig;
        return (
          <FixedAreaPerimeterDiscoveryWidget
            gridSize={fixedDiscoveryConfig.gridSize}
            targetArea={fixedDiscoveryConfig.targetArea}
            targetPerimeter={fixedDiscoveryConfig.targetPerimeter}
            numSolutions={fixedDiscoveryConfig.numSolutions}
            solutionShapes={fixedDiscoveryConfig.solutionShapes}
            onCompletion={setFixedAreaPerimeterDiscoveryCompleted}
          />
        );
      case 'perimeter-optimization':
        const optConfig = step.config as PerimeterOptimizationConfig;
        return (
          <PerimeterOptimizationWidget
            {...optConfig}
            onCompletion={setPerimeterOptimizationCompleted}
          />
        );
      case 'pemdas-multi-sum-discovery':
        const pemdasMultiSumConfig = step.config as PemdasMultiSumDiscoveryConfig;
        return (
          <PemdasMultiSumDiscoveryWidget
            {...pemdasMultiSumConfig}
            onCompletion={setPemdasMultiSumDiscoveryCompleted}
          />
        );
      case 'pemdas-div-sub-priority':
        const pemdasDivSubConfig = step.config as PemdasDivSubPriorityConfig;
        return (
          <PemdasDivSubPriorityWidget
            {...pemdasDivSubConfig}
            onCompletion={setPemdasDivSubPriorityCompleted}
          />
        );
      case 'pemdas-parentheses-discovery': // PEMDAS Level 3 Widget
        const pemdasParenthesesConfig = step.config as PemdasParenthesesDiscoveryConfig;
        return (
          <PemdasParenthesesDiscoveryWidget
            {...pemdasParenthesesConfig}
            onCompletion={setPemdasParenthesesDiscoveryCompleted}
          />
        );
      case 'pemdas-exponents-priority': // PEMDAS Level 4 Widget
        const pemdasExponentsConfig = step.config as PemdasExponentsPriorityConfig;
        return (
          <PemdasExponentsPriorityWidget
            {...pemdasExponentsConfig}
            onCompletion={setPemdasExponentsPriorityCompleted}
          />
        );
      case 'pemdas-complex-parentheses': // PEMDAS Level 5 Widget
        const pemdasComplexConfig = step.config as PemdasComplexParenthesesConfig;
        return (
          <PemdasComplexParenthesesWidget
            {...pemdasComplexConfig}
            onCompletion={setPemdasComplexParenthesesCompleted}
          />
        );
      case 'gcd-basic-objects': // New GCD Level 1 Widget
        const gcdBasicObjectsConfig = step.config as GCDBasicObjectsConfig;
        return (
          <GCDBasicObjectsWidget
            {...gcdBasicObjectsConfig}
            onCompletion={setGcdBasicObjectsCompleted}
          />
        );
      case 'gcd-three-sets': // New GCD Level 2 Widget
        const gcdThreeSetsConfig = step.config as GCDThreeSetsConfig;
        return (
          <GCDThreeSetsWidget
            {...gcdThreeSetsConfig}
            onCompletion={setGcdThreeSetsCompleted}
          />
        );
      case 'gcd-larger-numbers': // New GCD Level 3 Widget
        const gcdLargerNumbersConfig = step.config as GCDLargerNumbersConfig;
        return (
          <GCDLargerNumbersWidget
            {...gcdLargerNumbersConfig}
            onCompletion={setGcdLargerNumbersCompleted}
          />
        );
      case 'gcd-prime-factors': // New GCD Level 4 Widget
        const gcdPrimeFactorsConfig = step.config as GCDPrimeFactorsConfig;
        return (
          <GCDPrimeFactorsWidget
            {...gcdPrimeFactorsConfig}
            onCompletion={setGcdPrimeFactorsCompleted}
          />
        );
      case 'gcd-exponents': // New GCD Level 5 Widget
        const gcdExponentsConfig = step.config as GCDExponentsConfig;
        return (
          <GCDExponentsWidget
            {...gcdExponentsConfig}
            onCompletion={setGcdExponentsCompleted}
          />
        );
      case 'gcd-euclidean-algorithm': // New GCD Level 6 & 7 Widget
        const gcdEuclideanAlgorithmConfig = step.config as GCDEuclideanAlgorithmConfig;
        return (
          <GCDEuclideanAlgorithmWidget
            {...gcdEuclideanAlgorithmConfig}
            onCompletion={setGcdEuclideanAlgorithmCompleted}
          />
        );
      case 'slider-machine':
        goToNextStep();
        return;
      default:
        return <div className="p-10 bg-neutral-background_alt rounded-xl text-center">Widget in development: {step.widgetId}</div>;
    }
  };

  const renderStepContent = () => {
    if (currentStep.type === 'concept') {
      return (
        <div className="animate-bounce-in">
          <h2 className="text-3xl font-extrabold mb-6 text-center">{currentStep.title}</h2>
          <p className="text-xl text-neutral-text_muted text-center leading-relaxed">{currentStep.content}</p>
        </div>
      );
    }
    if (currentStep.type === 'quiz') {
      return (
        <div className="animate-bounce-in">
          <h2 className="text-2xl font-bold mb-8 text-center">{currentStep.question}</h2>
          <div className="space-y-4">
            {currentStep.options.map(opt => (
              <button 
                key={opt.id}
                onClick={() => setSelectedOptionId(opt.id)}
                className={`w-full p-5 text-left rounded-xl border-2 font-bold transition-all ${selectedOptionId === opt.id ? 'border-brand-primary bg-brand-secondary' : 'border-neutral-border bg-white hover:border-brand-primary'}`}
                aria-pressed={selectedOptionId === opt.id}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      );
    }
    if (currentStep.type === 'interactive') {
      return (
        <div className="animate-bounce-in flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-4 text-center">{currentStep.title}</h2>
          <p className="text-lg text-neutral-text_muted mb-8 text-center" dangerouslySetInnerHTML={{ __html: currentStep.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
          {renderWidget(currentStep)}
        </div>
      );
    }
    return null;
  };

  const isButtonDisabled = () => {
    if (showFeedback) return true;

    if (currentStep.type === 'concept') {
      return false;
    }
    if (currentStep.type === 'quiz') {
      return !selectedOptionId;
    }
    if (currentStep.type === 'interactive') {
      switch (currentStep.widgetId) {
        case 'numeric-inversion':
        case 'proportion-discovery':
        case 'decimal-calculator':
          return !numericValue;
        case 'comparison-table':
          return !comparisonSelection;
        case 'compound-sliders':
          return !compoundSlidersInteracted;
        case 'identify-fake':
          return !fakeTableSelection;
        case 'linked-proportions':
          return !linkedProportionChallengeAnswer;
        case 'slider-input':
          return !sliderInputAnswer;
        case 'proportion-equation':
          return !proportionEquationAnswer;
        case 'machine-discovery':
          return !discoveryCompleted; 
        case 'grid-area-perimeter-discovery':
          return !gridAreaPerimeterCompleted;
        case 'area-perimeter-variation':
          return !areaPerimeterVariationCompleted;
        case 'perimeter-area-optimization':
          return !perimeterAreaOptimizationCompleted;
        case 'simple-reflection-point':
          return !simpleReflectionCompleted;
        case 'shape-reflection-y-axis':
          return !shapeReflectionCompleted;
        case 'arbitrary-line-reflection':
          return !arbitraryLineReflectionCompleted;
        case 'arbitrary-line-shape-reflection':
            return !arbitraryLineShapeReflectionCompleted;
        case 'diagonal-reflection':
            return !diagonalReflectionCompleted;
        case 'oblique-line-reflection':
            return !obliqueLineReflectionCompleted;
        case 'grid-area-perimeter-holes':
            return !gridAreaPerimeterHolesCompleted;
        case 'fixed-area-perimeter-discovery':
            return !fixedAreaPerimeterDiscoveryCompleted;
        case 'perimeter-optimization':
            return !perimeterOptimizationCompleted;
        case 'pemdas-multi-sum-discovery':
            return !pemdasMultiSumDiscoveryCompleted;
        case 'pemdas-div-sub-priority':
            return !pemdasDivSubPriorityCompleted;
        case 'pemdas-parentheses-discovery': // PEMDAS Level 3
            return !pemdasParenthesesDiscoveryCompleted;
        case 'pemdas-exponents-priority': // PEMDAS Level 4
            return !pemdasExponentsPriorityCompleted;
        case 'pemdas-complex-parentheses': // PEMDAS Level 5
            return !pemdasComplexParenthesesCompleted;
        case 'gcd-basic-objects': // New GCD Level 1
            return !gcdBasicObjectsCompleted;
        case 'gcd-three-sets': // New GCD Level 2
            return !gcdThreeSetsCompleted;
        case 'gcd-larger-numbers': // New GCD Level 3
            return !gcdLargerNumbersCompleted;
        case 'gcd-prime-factors': // New GCD Level 4
            return !gcdPrimeFactorsCompleted;
        case 'gcd-exponents': // New GCD Level 5
            return !gcdExponentsCompleted;
        case 'gcd-euclidean-algorithm': // New GCD Level 6 & 7
            return !gcdEuclideanAlgorithmCompleted;
        case 'slider-machine':
          return false;
        default:
          return true;
      }
    }
    return true;
  };

  return (
    <div className="flex flex-col h-screen p-6 bg-white overflow-y-auto"> 
      <header className="flex items-center space-x-4 mb-10">
        <button onClick={onExit} className="p-2 -ml-2 rounded-full hover:bg-neutral-background_alt focus:outline-none focus:ring-2 focus:ring-brand-primary" aria-label="Exit Lesson">
          <CloseIcon className="w-6 h-6 text-neutral-text_muted" />
        </button>
        <ProgressBar current={stepIndex + 1} total={lesson.steps.length} />
      </header>
      
      <main className="flex-grow flex flex-col justify-center max-w-lg mx-auto w-full">
        {renderStepContent()}
      </main>
      
      <footer className="mt-8 pt-4">
        {!showFeedback && (
            <Button 
                onClick={handleCheck} 
                disabled={isButtonDisabled()}
            >
                {currentStep.type === 'concept' ? 'Understood!' : 'Check'}
            </Button>
        )}
      </footer>
      
      {showFeedback && (
        <FeedbackSheet 
          isCorrect={isCorrect} 
          explanation={currentStep.explanation}
          onContinue={isCorrect ? goToNextStep : undefined}
          onTryAgain={!isCorrect ? goToNextStep : undefined}
        />
      )}
    </div>
  );
};

export default LessonScreen;