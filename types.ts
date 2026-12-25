
export type UserRole = 'student' | 'parent' | 'teacher';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  age: number;
  level: string;
  progress: {
    [lessonId: string]: boolean;
  };
  xp: number;
}

export interface Course {
  id:string;
  title: string;
  subject: 'math' | 'physics' | 'geometry';
  description: string;
  icon: any;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  xp: number;
  steps: LessonStep[];
}

export type LessonStep = ConceptStep | QuizStep | InteractiveStep;

export interface ConceptStep {
  type: 'concept';
  title: string;
  content: string;
  visual?: string;
}

export interface QuizStep {
  type: 'quiz';
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface InteractiveStep {
  type: 'interactive';
  widgetId: string;
  title: string;
  content: string;
  // Using a union type for specific widget configs
  config: 
    | any // Fallback for unspecified widgets
    | IdentifyFakeConfig
    | CompoundSliderConfig
    | LinkedProportionConfig
    | SliderInputConfig
    | ProportionEquationConfig
    | GridAreaPerimeterDiscoveryConfig
    | AreaPerimeterVariationConfig
    | PerimeterAreaOptimizationConfig
    | GridAreaPerimeterHolesConfig
    | FixedAreaPerimeterDiscoveryConfig
    | PerimeterOptimizationConfig
    | SimpleReflectionPointConfig
    | ShapeReflectionConfig
    | ArbitraryLineReflectionConfig
    | ArbitraryLineShapeReflectionConfig
    | DiagonalReflectionConfig
    | ObliqueLineReflectionConfig
    | PemdasMultiSumDiscoveryConfig 
    | PemdasDivSubPriorityConfig
    | PemdasParenthesesDiscoveryConfig
    | PemdasExponentsPriorityConfig
    | PemdasComplexParenthesesConfig
    | GCDBasicObjectsConfig      // New GCD widget config
    | GCDThreeSetsConfig        // New GCD widget config
    | GCDLargerNumbersConfig    // New GCD widget config
    | GCDPrimeFactorsConfig     // New GCD widget config
    | GCDExponentsConfig        // New GCD widget config
    | GCDEuclideanAlgorithmConfig; // New GCD widget config
  correctAnswer?: any;
  explanation?: string;
}

// Specific widget configs for better type inference
export interface IdentifyFakeTableData {
  input: number;
  output: number;
}
export interface IdentifyFakeTable {
  id: string;
  data: IdentifyFakeTableData[];
}
export interface IdentifyFakeConfig {
  tables: IdentifyFakeTable[];
}

export interface CompoundSliderConfig {
  input1Name: string;
  input1Emoji: string;
  input1Max: number;
  input1Ratio: number;
  input2Name: string;
  input2Emoji: string;
  input2Max: number;
  input2Ratio: number;
  baseOutput: number;
  outputEmoji: string;
}

export interface LinkedProportionConfig {
  input1Name: string;
  input1Emoji: string;
  input1BaseValue: number;
  input2Name: string;
  input2Emoji: string;
  input2BaseValue: number;
  outputName: string;
  outputEmoji: string;
  outputBaseValue: number;
  maxBatches: number;
  
  // New properties for the numeric challenge within LinkedProportionWidget
  challengeQuestion: string;
  challengeTargetOutput: number;
  challengeVariable: string; // e.g., "batches"
}

export interface SliderInputConfig {
  ratio: number;
  sliderMax: number;
  promptInput: number; // The input value to ask the user about (e.g., "5 oranges")
  outputEmoji: string;
}

export interface ProportionEquationConfig {
  equationLatex: string;
  variable: string; // e.g., "x"
}

export interface GridAreaPerimeterDiscoveryConfig {
  gridSize: number; // e.g., 5 for a 5x5 grid
  initialSquares: number; // number of squares user can place
  targetArea: number;
  targetPerimeter: number;
}

interface Cell { // Re-using Cell type for saved shapes
  row: number;
  col: number;
}

export interface AreaPerimeterVariationConfig {
  gridSize: number;
  fixedArea: number; // The area that must be maintained
  minPerimetersRequired: number; // How many unique perimeters to find
  explanationPerimeters: { area: number; perimeter: number; description: string; cells: Cell[] }[]; // Examples for feedback
}

export interface PerimeterAreaOptimizationConfig {
  gridSize: number;
  fixedPerimeter: number;
  initialSquaresToPlace: number;
  areaChallenges: number[]; // Array of target areas to achieve with fixed perimeter
  optimalArea: number; // The optimal area for the fixed perimeter
}

// New widget configs for Geometry Fun
export interface GridAreaPerimeterHolesConfig {
  gridSize: number;
  initialSquares: number;
  targetArea: number;
  targetPerimeter: number;
  minHolesRequired: number;
}

export interface FixedAreaPerimeterDiscoveryConfig {
  gridSize: number;
  targetArea: number;
  targetPerimeter: number;
  numSolutions: number; // Total number of distinct shapes to find
  solutionShapes: { cells: Cell[], description: string }[]; // Predefined solutions for hints/checking
}

export interface PerimeterOptimizationConfig {
  gridSize: number;
  fixedArea: number;
  minPerimeterTarget: number; // The absolute minimum perimeter
  scoring: { perimeterThreshold: number; stars: number; message: string }[];
  hints: string[]; // Progressive hints
}


// SYMMETRY WIDGETS INTERFACES
export interface Point { // Moved Point to top-level for broader use
  x: number;
  y: number;
}

export interface SimpleReflectionPointConfig {
  gridSize: number; // e.g. 10 means a -10 to 10 grid
  initialPoint: Point;
  reflectionAxis: 'x' | 'y';
}

export interface ShapeVertex extends Point { // Changed to export interface
  id: string; // 'A', 'B', etc.
}

interface Shape {
  type: 'triangle' | 'quadrilateral' | 'polygon';
  vertices: ShapeVertex[];
}

export interface ShapeReflectionConfig {
  gridSize: number;
  shape: Shape;
  reflectionAxis: 'x' | 'y';
}

export interface ArbitraryLineReflectionConfig {
  gridSize: number;
  initialPoint: Point;
  reflectionLine: {
    type: 'vertical' | 'horizontal';
    value: number;
  };
}

export interface ArbitraryLineShapeReflectionConfig {
  gridSize: number;
  shape: Shape;
  reflectionLine: {
    type: 'vertical' | 'horizontal';
    value: number;
  };
}

export interface DiagonalReflectionConfig {
  gridSize: number;
  initialPoint?: Point;
  shape?: Shape;
  lineType: 'y=x' | 'y=-x';
}

export interface ObliqueLineReflectionConfig {
  gridSize: number;
  initialPoint: Point;
  line: {
    m: number; // slope
    c: number; // y-intercept
  };
}

// NEW PEMDAS WIDGET CONFIGS
export interface PemdasMultiSumDiscoveryConfig {
  expressionComponents: (string | number)[]; // e.g., [3, '+', 2, '×', 4]
  correctAnswer: number;
}

export interface PemdasDivSubPriorityConfig {
  expressionComponents: (string | number)[]; // e.g., [8, '-', 6, '÷', 2]
  correctAnswer: number;
}

// New PEMDAS Level 3: Parentheses as Superheroes
export interface PemdasParenthesesDiscoveryConfig {
  expression: string; // "3 × (2 + 5)"
  parenthesizedSegment: {
    start: number; // Index in string for '('
    end: number;   // Index in string for ')'
    operation: string; // "2 + 5"
    result: number; // 7
  };
  correctAnswer: number; // 21
  question: string;
}

// New PEMDAS Level 4: Exponents - The New Power
export interface PemdasExponentsPriorityConfig {
  expression: string; // "4 + 3²"
  exponentSegment: {
    base: number; // 3
    power: number; // 2
    result: number; // 9
  };
  correctAnswer: number; // 13
  question: string;
  pemdasHierarchy: string[]; // ['PARENTHESES', 'EXPONENTS', '× ÷', '+ -']
}

// New PEMDAS Level 5: Complex Parentheses with Multiple Operations
export interface PemdasComplexParenthesesConfig {
  expression: string; // "(5 + 3) × (4 - 1)"
  parenthesesGroupA: {
    id: 'A';
    operation: string; // "5 + 3"
    result: number; // 8
    color: string; // e.g., 'blue'
  };
  parenthesesGroupB: {
    id: 'B';
    operation: string; // "4 - 1"
    result: number; // 3
    color: string; // e.g., 'red'
  };
  mainOperation: string; // "×"
  correctAnswer: number; // 24
  question: string;
}

// NEW GCD WIDGET CONFIGS
export interface GCDBasicObjectsConfig {
  num1: number; // e.g., 12 circles
  num2: number; // e.g., 18 squares
  emoji1: string;
  emoji2: string;
  correctGCD: number;
  testBoxSizes: number[];
}

export interface GCDThreeSetsConfig {
  num1: number; // e.g., 16 circles
  num2: number; // e.g., 24 squares
  num3: number; // e.g., 32 triangles
  emoji1: string;
  emoji2: string;
  emoji3: string;
  correctGCD: number;
}

export interface GCDLargerNumbersConfig {
  num1: number; // e.g., 36
  num2: number; // e.g., 48
  correctGCD: number;
  guidedSteps: number[]; // divisors to suggest
}

// NEW GCD LEVEL 4: Prime Factors
export interface PrimeFactor {
  value: number;
  id: string; // Unique ID for dragging
}

export interface GCDPrimeFactorsConfig {
  num1: number;
  num2: number;
  primeFactors1: number[]; // e.g., [2, 2, 2, 3]
  primeFactors2: number[]; // e.g., [2, 2, 3, 5]
  correctGCD: number;
  explanationText: string;
}

// NEW GCD LEVEL 5: Exponents
export interface FactorExponent {
  prime: number;
  exponent: number;
}

export interface GCDExponentsConfig {
  num1: number;
  num2: number;
  factorsExp1: FactorExponent[]; // e.g., [{prime: 2, exponent: 3}, {prime: 3, exponent: 2}]
  factorsExp2: FactorExponent[]; // e.g., [{prime: 2, exponent: 2}, {prime: 3, exponent: 3}]
  commonPrimes: number[]; // e.g., [2, 3]
  correctGCD: number;
  question: string;
}

// NEW GCD LEVEL 6/7: Euclidean Algorithm
export interface EuclideanStep {
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
}

export interface GCDEuclideanAlgorithmConfig {
  num1: number;
  num2: number;
  correctGCD: number;
  steps?: EuclideanStep[]; // For pre-defined animated steps
  predictionQuestion?: string;
  predictionAnswer?: number;
}
