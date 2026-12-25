
import { Course } from '../types';
import { MathIcon, PhysicsIcon } from '../components/Icons'; // Keep PhysicsIcon for now, though it's being replaced

export const mockUser = {
  id: 'user-1',
  name: 'Alex',
  role: 'student',
  age: 14,
  level: '8th Grade',
  progress: {},
  xp: 0,
};

export const courses: Course[] = [
  {
    id: 'math-proportions',
    title: 'The Magic of Proportions',
    subject: 'math',
    description: 'From orange machines to predictive models.',
    icon: MathIcon,
    lessons: [
      {
        id: 'm-n1',
        title: 'Level 1: The Discovery',
        xp: 50,
        steps: [
          {
            type: 'interactive',
            widgetId: 'machine-discovery',
            title: "What's Happening?",
            content: "Observe the machine. Click on each orange to see how many glasses it produces.",
            config: { ratio: 2, initialItems: 3 }
          }
        ]
      },
      {
        id: 'm-n2',
        title: 'Level 2: Direct Application',
        xp: 60,
        steps: [
          {
            type: 'interactive',
            widgetId: 'slider-input',
            title: "You Control the Machine and Answer",
            content: "Use the slider to explore the relationship. Then, answer the question.",
            config: { 
              ratio: 2, 
              sliderMax: 7, 
              promptInput: 5, 
              outputEmoji: '🥤'
            },
            correctAnswer: 10,
            explanation: "Each orange produces 2 glasses. If you put 5 oranges, you get 5 x 2 = 10 glasses."
          }
        ]
      },
      {
        id: 'm-n3',
        title: 'Level 3: The Reverse Path',
        xp: 70,
        steps: [
          {
            type: 'interactive',
            widgetId: 'numeric-inversion',
            title: "Production by Target",
            content: "You need 14 glasses. How many oranges should you use?",
            config: { ratio: 2, targetOutput: 14 },
            correctAnswer: 7,
            explanation: "If each orange gives 2 glasses, divide 14 by 2 to get 7 oranges."
          }
        ]
      },
      {
        id: 'm-n4',
        title: 'Level 4: New Recipe',
        xp: 80,
        steps: [
          {
            type: 'interactive',
            widgetId: 'proportion-discovery',
            title: "Special Lemonade",
            content: "4 lemons produce 12 glasses. What is the new ratio?",
            config: { input: 4, output: 12 },
            correctAnswer: 3,
            explanation: "12 divided by 4 is 3. Each lemon yields three times as much!"
          }
        ]
      },
      {
        id: 'm-n5',
        title: 'Level 5: The Machine Duel',
        xp: 100,
        steps: [
          {
            type: 'interactive',
            widgetId: 'comparison-table',
            title: "Machine A vs Machine B",
            content: "Compare: 3 oranges → 6 glasses vs 2 lemons → 10 glasses. Which fruit yields more per unit?",
            config: { machineA: 2, machineB: 5 },
            correctAnswer: 'B',
            explanation: "Machine B yields 5 glasses per fruit, while A only yields 2."
          }
        ]
      },
      {
        id: 'm-n6',
        title: 'Level 6: Decimal Proportion',
        xp: 120,
        steps: [
          {
            type: 'interactive',
            widgetId: 'decimal-calculator',
            title: "Sugar and Juice",
            content: "2 cups of sugar → 5 glasses of juice. How many glasses do you get with just 1 cup?",
            config: { input: 2, output: 5 },
            correctAnswer: 2.5,
            explanation: "5 / 2 = 2.5. Proportions are not always whole numbers."
          }
        ]
      },
      {
        id: 'm-n7',
        title: 'Level 7: Planning Cakes',
        xp: 150,
        steps: [
          {
            type: 'interactive',
            widgetId: 'linked-proportions',
            title: "The Magic Recipe: Slide and Calculate!",
            content: "A basic recipe: 2 eggs and 1 cup of flour = 6 cakes. Use the slider to explore. Then, answer the specific question.",
            config: {
              input1Name: 'Eggs',
              input1Emoji: '🥚',
              input1BaseValue: 2,
              input2Name: 'Flour',
              input2Emoji: '🍚',
              input2BaseValue: 1,
              outputName: 'Cakes',
              outputEmoji: '🍰',
              outputBaseValue: 6,
              maxBatches: 5,

              challengeQuestion: "If you want a total of {challengeTargetOutput} {outputName}, how many {challengeVariable} should you prepare?",
              challengeTargetOutput: 72,
              challengeVariable: "batches",
            },
            correctAnswer: 12,
            explanation: "To get 72 cakes, and knowing that one batch produces 6 cakes, you need 72 / 6 = 12 batches."
          }
        ]
      },
      {
        id: 'm-n8',
        title: 'Level 8: The Impostor',
        xp: 180,
        steps: [
          {
            type: 'interactive',
            widgetId: 'identify-fake',
            title: "Which one is NOT proportional?",
            content: "Analyze the three tables. One of them does not maintain a constant relationship between input and output.",
            config: {
              tables: [
                { id: 'A', data: [{ input: 1, output: 2 }, { input: 2, output: 4 }, { input: 3, output: 6 }] },
                { id: 'B', data: [{ input: 1, output: 3 }, { input: 2, output: 6 }, { input: 3, output: 9 }] },
                { id: 'C', data: [{ input: 1, output: 4 }, { input: 2, output: 8 }, { input: 3, output: 7 }] }
              ]
            },
            correctAnswer: 'C',
            explanation: "Correct! In Table C, the relationship between input and output is not constant (4, 4, and then 3.5). Proportions must maintain the same relationship."
          }
        ]
      },
      {
        id: 'm-n9',
        title: 'Level 9: Party Planning',
        xp: 200,
        steps: [
          {
            type: 'quiz',
            question: "1L of juice serves 4 people. You have 15 guests. How many WHOLE liters should you buy?",
            options: [
              { id: '3', text: "3 Liters" },
              { id: '4', text: "4 Liters" },
              { id: '3.75', text: "3.75 Liters" }
            ],
            correctOptionId: '4',
            explanation: "Although 15/4 is 3.75, stores only sell whole bottles. You need 4 so everyone has juice!"
          }
        ]
      }
    ]
  },
  {
    id: 'geometry-area-perimeter',
    title: 'Fun Geometry: Area and Perimeter',
    subject: 'geometry',
    description: 'Explore and build shapes while learning about their measurements.',
    icon: MathIcon,
    lessons: [
      {
        id: 'ap-n1',
        title: 'Level 1: Discovery of Measurements',
        xp: 50,
        steps: [
          {
            type: 'interactive',
            widgetId: 'grid-area-perimeter-discovery',
            title: "Build a figure",
            content: `Your goal is to build a figure with **Area = 6 u²** and **Perimeter = 10 u**! Drag and drop squares onto the grid.
            
            When adding a square next to the first one, what happens to the perimeter?
            How many edges STOP being exterior when squares touch?`,
            config: {
              gridSize: 5,
              initialSquares: 6,
              targetArea: 6,
              targetPerimeter: 10,
            },
            correctAnswer: true,
            explanation: "Congratulations! You have built a figure with the correct area and perimeter."
          }
        ]
      },
      {
        id: 'ap-n2',
        title: 'Level 2: Constant Area, Variable Perimeter',
        xp: 75,
        steps: [
          {
            type: 'interactive',
            widgetId: 'area-perimeter-variation',
            title: "Find shapes with the same area and different perimeters",
            content: `With a fixed area of **8 u²**, your challenge is to find and save **3 different shapes** that have different perimeters.
            
            **Reflective Question:** Why do you think, with the SAME area, we can get DIFFERENT perimeters?`,
            config: {
              gridSize: 5,
              fixedArea: 8,
              minPerimetersRequired: 3,
              explanationPerimeters: [
                {
                  area: 8,
                  perimeter: 12,
                  description: "2x4 Rectangle (more efficient)",
                  cells: [
                    { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 }, { row: 1, col: 4 },
                    { row: 2, col: 1 }, { row: 2, col: 2 }, { row: 2, col: 3 }, { row: 2, col: 4 },
                  ]
                },
                {
                  area: 8,
                  perimeter: 18,
                  description: "1x8 Line (less efficient)",
                  cells: [
                    { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 },
                    { row: 0, col: 4 }, { row: 1, col: 4 }, { row: 2, col: 4 }, { row: 3, col: 4 },
                  ]
                },
                {
                  area: 8,
                  perimeter: 14,
                  description: "Irregular shape (intermediate)",
                  cells: [
                    { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 },
                    { row: 2, col: 1 }, { row: 2, col: 2 }, { row: 2, col: 3 },
                    { row: 3, col: 3 }, { row: 0, col: 3 }
                  ]
                }
              ]
            },
            correctAnswer: true,
            explanation: `Amazing! You've discovered that perimeter can vary greatly for the same area.
            
            **Reflection:** Perimeter measures the boundary of a figure, while area measures the space it occupies. More "compact" shapes usually have smaller perimeters, while more "elongated" or "jagged" ones have larger perimeters.`
          }
        ]
      },
      {
        id: 'ap-n3',
        title: 'Level 3: Constant Perimeter, Variable Area',
        xp: 100,
        steps: [
          {
            type: 'interactive',
            widgetId: 'perimeter-area-optimization',
            title: "Maximize area with fixed perimeter",
            content: `With a fixed perimeter of **16 u**, your mission is to build figures and discover the maximum possible area.
            
            **Important!** If your perimeter exceeds 16 u, the counter will turn red and you won't be able to advance.`,
            config: {
              gridSize: 7,
              initialSquaresToPlace: 15,
              areaChallenges: [15],
              optimalArea: 15,
            },
            correctAnswer: true,
            explanation: `Congratulations, you've reached the "Mathematical Optimum"!
            
            With a fixed perimeter of **16 u**, the shape that maximizes the area with 15 u² is a **3x5 rectangle**. This rectangle has:
            
            *   Area = 3 × 5 = 15 u²
            *   Perimeter = 2 × (3 + 5) = 16 u
            
            It's the most efficient shape for this perimeter.`
          }
        ]
      },
      {
        id: 'ap-n4',
        title: 'Level 4: Shapes with "Holes"',
        xp: 120,
        steps: [
          {
            type: 'interactive',
            widgetId: 'grid-area-perimeter-holes',
            title: "Perimeter with Holes: Explore!",
            content: `Your goal is to build a figure with **Area = 10 u²** and **Perimeter = 20 u**, but with at least one completely enclosed empty space!
            
            **Key Concept:** INNER edges also add to the total perimeter.`,
            config: {
              gridSize: 6,
              initialSquares: 10,
              targetArea: 10,
              targetPerimeter: 20,
              minHolesRequired: 1,
            },
            correctAnswer: true,
            explanation: `Amazing! You've created a shape with holes and achieved the goal.
            
            **Why do holes increase the perimeter so much?**
            Each time you form a "hole", the inner edges of that void also become part of the figure's "outer boundary" for perimeter calculation. It's as if the perimeter traces both the exterior and the contour of each hole, significantly increasing the total measurement.`
          }
        ]
      },
      {
        id: 'ap-n5',
        title: 'Level 5: Fixed Area-Perimeter Relationship',
        xp: 150,
        steps: [
          {
            type: 'interactive',
            widgetId: 'fixed-area-perimeter-discovery',
            title: "All possible shapes (A=12, P=14)",
            content: `Your mission is to find **all possible unique figures** that have an **area of 12 u²** and a **perimeter of 14 u**. There are 5 solutions!
            
            **Hint:** Start with a 3x4 rectangle.`,
            config: {
              gridSize: 7,
              targetArea: 12,
              targetPerimeter: 14,
              numSolutions: 5,
              solutionShapes: [
                // 3x4 Rectangle (horizontal orientation)
                { cells: [
                  { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 },
                  { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 },
                  { row: 2, col: 0 }, { row: 2, col: 1 }, { row: 2, col: 2 }, { row: 2, col: 3 },
                ], description: "3x4 Rectangle" },
                // 4x3 Rectangle (vertical orientation)
                { cells: [
                  { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
                  { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 },
                  { row: 2, col: 0 }, { row: 2, col: 1 }, { row: 2, col: 2 },
                  { row: 3, col: 0 }, { row: 3, col: 1 }, { row: 3, col: 2 },
                ], description: "4x3 Rectangle" },
                // L-shape (example of non-rectangular)
                { cells: [
                  { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
                  { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 },
                  { row: 2, col: 0 }, { row: 2, col: 1 }, { row: 2, col: 2 },
                  { row: 3, col: 0 }, { row: 3, col: 1 }, { row: 3, col: 2 },
                  { row: 4, col: 0 }, { row: 4, col: 1 }
                ], description: "L-Shape" },
                // Another irregular shape or with concavities
                { cells: [
                  { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 },
                  { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 },
                  { row: 2, col: 0 }, { row: 2, col: 1 }, { row: 2, col: 2 },
                  { row: 3, col: 2 }
                ], description: "Stepped shape" },
                // Cross shape
                { cells: [
                  { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 },
                  { row: 0, col: 1 }, { row: 2, col: 1 },
                  { row: 0, col: 2 }, { row: 2, col: 2 },
                  { row: 3, col: 1 }, { row: 3, col: 2 }
                ], description: "Cross" }
              ].map(s => ({...s, cells: s.cells.map(c => ({row:c.row+1, col:c.col+1})) })) // Adjust cells to start from 1,1
            },
            correctAnswer: true,
            explanation: `Congratulations, you've found all the shapes!
            
            **What do all these shapes have in common?**
            They all have the same area and perimeter, but their shapes are very different. This demonstrates that area and perimeter are distinct measurements and that one does not completely determine the other. More "compact" shapes tend to have smaller perimeters for the same area.`
          }
        ]
      },
      {
        id: 'ap-n6',
        title: 'Level 6: Minimum Perimeter',
        xp: 200,
        steps: [
          {
            type: 'interactive',
            widgetId: 'perimeter-optimization',
            title: "Challenge: Minimize Perimeter (Area = 20 u²)",
            content: `With a fixed area of **20 u²**, your goal is to build the shape that has the **LEAST possible perimeter**. Try to get 3 stars!`,
            config: {
              gridSize: 8,
              fixedArea: 20,
              minPerimeterTarget: 18,
              scoring: [
                { perimeterThreshold: 18, stars: 3, message: "Amazing! You've found the minimum perimeter!" },
                { perimeterThreshold: 20, stars: 2, message: "Very good! You're close to the minimum." },
                { perimeterThreshold: 22, stars: 1, message: "Keep trying! You can make it more compact." },
              ],
              hints: [
                "**Hint 1:** Try to make the figure as 'compact' as possible. Avoid elongated shapes or those with many 'indentations'.",
                "**Hint 2:** The most efficient shapes (with smaller perimeter for the same area) resemble a **square** or a rectangle with very similar side lengths.",
                "**Hint 3:** Which regular figure of 20 squares (5x4) has the best area-perimeter ratio? Think of a rectangle that approximates a square."
              ]
            },
            correctAnswer: true,
            explanation: `Congratulations! You have found the shape that minimizes the perimeter.
            
            For a fixed area, the most **compact** shape (like a square or a rectangle with close sides) will always have the smallest perimeter. In this case, a **4x5 rectangle** has an area of 20 u² and a perimeter of 18 u, which is the minimum possible.`
          }
        ]
      },
    ]
  },
  {
    id: 'geometry-symmetry',
    title: 'Reflection and Symmetry',
    subject: 'geometry',
    description: 'Master geometric transformations and discover the beauty of symmetry.',
    icon: MathIcon,
    lessons: [
      {
        id: 'sym-n1',
        title: 'Level 1: Simple Vertical Mirror',
        xp: 50,
        steps: [
          {
            type: 'interactive',
            widgetId: 'simple-reflection-point',
            title: "Reflect point A",
            content: "The Y-axis (the bright line) is your mirror. Drag the reflected point A' to its correct position.",
            config: {
              gridSize: 5,
              initialPoint: { x: -4, y: 3 },
              reflectionAxis: 'y',
            },
            correctAnswer: true,
            explanation: "Correct! The reflected point A' is at (4, 3). The 'x' coordinate changes sign (-4 → 4), while the 'y' stays the same."
          }
        ]
      },
      {
        id: 'sym-n2',
        title: 'Level 2: Triangle over Vertical Axis',
        xp: 75,
        steps: [
          {
            type: 'interactive',
            widgetId: 'shape-reflection-y-axis',
            title: "Reflect triangle ABC",
            content: "Reflect the entire triangle over the Y-axis. You can move the vertices individually. What happens to the coordinates of each point?",
            config: {
              gridSize: 6,
              shape: {
                type: 'triangle',
                vertices: [
                  { id: 'A', x: -3, y: 2 },
                  { id: 'B', x: -5, y: 1 },
                  { id: 'C', x: -2, y: -1 }
                ]
              },
              reflectionAxis: 'y',
            },
            correctAnswer: true,
            explanation: `Perfect! You have reflected the triangle correctly.
            
| Original | Reflected |
|:---:|:---:|
| A(-3, 2) | A'(3, 2) |
| B(-5, 1) | B'(5, 1) |
| C(-2,-1) | C'(2,-1) |

**Conclusion:** When reflecting over the Y-axis, the 'x' coordinate of each point changes sign, but the 'y' stays the same. The general rule is: **(x, y) → (-x, y)**`
          }
        ]
      },
      {
        id: 'sym-n3',
        title: 'Level 3: Horizontal Axis (x=0)',
        xp: 100,
        steps: [
          {
            type: 'interactive',
            widgetId: 'shape-reflection-y-axis',
            title: "Reflect the trapezoid over the X-axis",
            content: "Now the mirror is the X-axis. Drag the vertices to reflect the figure and discover the new rule. Which coordinate changes now?",
            config: {
              gridSize: 6,
              shape: {
                type: 'quadrilateral',
                vertices: [
                  { id: 'A', x: 2, y: 4 },
                  { id: 'B', x: 4, y: 3 },
                  { id: 'C', x: 5, y: 1 },
                  { id: 'D', x: 1, y: 2 }
                ]
              },
              reflectionAxis: 'x',
            },
            correctAnswer: true,
            explanation: `Excellent! You have mastered horizontal reflection.
            
| Original | Reflected |
|:---:|:---:|
| A(2, 4) | A'(2, -4) |
| B(4, 3) | B'(4, -3) |
| C(5, 1) | C'(5, -1) |
| D(1, 2) | D'(1, -2) |

**Conclusion:** When reflecting over the X-axis, the 'y' coordinate of each point changes sign, but the 'x' stays the same. The general rule is: **(x, y) → (x, -y)**`
          }
        ]
      },
      {
        id: 'sym-n4',
        title: 'Level 4: Mirror on Arbitrary Vertical Line',
        xp: 150,
        steps: [
          {
            type: 'interactive',
            widgetId: 'arbitrary-line-reflection',
            title: "Reflect the point over line x=3",
            content: "The mirror is no longer on the axis. Drag A' to its correct position. Use the distance guides to help you.",
            config: {
              gridSize: 7,
              initialPoint: { x: 1, y: 5 },
              reflectionLine: {
                type: 'vertical',
                value: 3
              },
            },
            correctAnswer: true,
            explanation: `Very well done! The key is the distance to the mirror.
            
1.  **Distance to mirror:** Point A(1, 5) is |1 - 3| = **2 units** from line x=3.
2.  **Reflection position:** The reflected point A' must also be 2 units away, but on the other side. Its new x-coordinate is 3 + 2 = **5**.
3.  **Final coordinate:** A'(5, 5).

The 'y' coordinate does not change because the mirror is vertical.`
          }
        ]
      },
      {
        id: 'sym-n5',
        title: 'Level 5: Arbitrary Horizontal Mirror',
        xp: 175,
        steps: [
          {
            type: 'interactive',
            widgetId: 'arbitrary-line-shape-reflection',
            title: "Reflect the polygon over line y=2",
            content: "The mirror is now a horizontal line at **y=2**. Use the virtual ruler that appears when dragging to measure distances.",
            config: {
              gridSize: 8,
              shape: {
                type: 'polygon',
                vertices: [
                  { id: 'A', x: -5, y: 4 },
                  { id: 'B', x: -2, y: 5 },
                  { id: 'C', x: 1, y: 3 },
                  { id: 'D', x: -1, y: 1 },
                  { id: 'E', x: -4, y: 1 }
                ]
              },
              reflectionLine: {
                type: 'horizontal',
                value: 2
              },
            },
            correctAnswer: true,
            explanation: "Good job! The rule is similar: the 'x' coordinate does not change. The new 'y' coordinate is calculated by maintaining the same distance to the line y=2. For example, D(-1, 1) is 1 unit BELOW y=2, so D'(-1, 3) is 1 unit ABOVE."
          }
        ]
      },
      {
        id: 'sym-n6',
        title: 'Level 6: Diagonal Mirror (y=x)',
        xp: 200,
        steps: [
          {
            type: 'interactive',
            widgetId: 'diagonal-reflection',
            title: "Reflect the point over line y=x",
            content: "A new challenge! The mirror is a diagonal line. Observe how the coordinates swap.",
            config: {
              gridSize: 6,
              initialPoint: { x: 2, y: 4 },
              lineType: 'y=x',
            },
            correctAnswer: true,
            explanation: "Exactly! Point A(2, 4) is reflected to A'(4, 2). When reflecting over the line y=x, the coordinates simply swap. The rule is: **(x, y) → (y, x)**"
          }
        ]
      },
      {
        id: 'sym-n7',
        title: 'Level 7: Diagonal Mirror (y=-x)',
        xp: 225,
        steps: [
          {
            type: 'interactive',
            widgetId: 'diagonal-reflection',
            title: "Reflect the triangle over line y=-x",
            content: "Now the mirror is y=-x. Reflect each point and observe the pattern. What happens to the coordinates now?",
            config: {
              gridSize: 7,
              shape: {
                type: 'triangle',
                vertices: [
                  { id: 'A', x: 2, y: 5 },
                  { id: 'B', x: 6, y: 4 },
                  { id: 'C', x: 3, y: 1 },
                ]
              },
              lineType: 'y=-x',
            },
            correctAnswer: true,
            explanation: "Incredible! Not only do the coordinates swap, but they also change sign. The rule is: **(x, y) → (-y, -x)**. For example, A(2, 5) becomes A'(-5, -2)."
          }
        ]
      },
      {
        id: 'sym-n8',
        title: 'Level 8: Oblique Line Mirror',
        xp: 300,
        steps: [
          {
            type: 'interactive',
            widgetId: 'oblique-line-reflection',
            title: "Reflect the point over line y=2x",
            content: "This is the final challenge. Use the visual tools to find the reflection over a line with a slope. The key is **perpendicularity**.",
            config: {
              gridSize: 8,
              initialPoint: { x: 4, y: 8 },
              line: { m: 2, c: 0 },
            },
            correctAnswer: true,
            explanation: `You did it! Point A(4, 8) is reflected to A'(8, 4).
            
1.  The line connecting A and A' must be perpendicular to y=2x (slope -1/2).
2.  The midpoint between A and A' must be on the line y=2x.

This is how the physics of light works: the angle of incidence equals the angle of reflection.`
          }
        ]
      }
    ]
  },
  {
    id: 'math-pemdas',
    title: 'The Secret Order of Numbers (PEMDAS)',
    subject: 'math',
    description: 'Discover the hierarchy of operations and solve any expression.',
    icon: MathIcon,
    lessons: [
      {
        id: 'pemdas-n1',
        title: 'Level 1: Multiplication vs. Addition - The Classic Mistake',
        xp: 50,
        steps: [
          {
            type: 'interactive',
            widgetId: 'pemdas-multi-sum-discovery',
            title: "Robot Challenge: Who goes first?",
            content: `Solve **3 + 2 × 4**. Drag the blocks to the robots to indicate the correct order of operations.`,
            config: {
              expressionComponents: [3, '+', 2, '×', 4],
              correctAnswer: 11,
            },
            explanation: `You got it! Multiplication (2 × 4 = 8) always comes before addition (3 + 8 = 11). Remember: **M before A**.`
          }
        ]
      },
      {
        id: 'pemdas-n2',
        title: 'Level 2: Division vs. Subtraction - Sister Priority',
        xp: 75,
        steps: [
          {
            type: 'interactive',
            widgetId: 'pemdas-div-sub-priority',
            title: "Levelled Robots: Division Attacks!",
            content: `Solve **8 - 6 ÷ 2**. The robots now have priority levels. Place the operations correctly.`,
            config: {
              expressionComponents: [8, '-', 6, '÷', 2],
              correctAnswer: 5,
            },
            explanation: `Excellent! Division (6 ÷ 2 = 3) has the same high priority as multiplication, so it comes before subtraction (8 - 3 = 5). The rule is: **MD before AS**.`
          }
        ]
      },
      {
        id: 'pemdas-n3',
        title: 'Level 3: Parentheses as Superheroes',
        xp: 100,
        steps: [
          {
            type: 'interactive',
            widgetId: 'pemdas-parentheses-discovery',
            title: "Who goes first? Parentheses rule!",
            content: "Solve **3 × (2 + 5)**. Click on the operation inside the parentheses to activate it.",
            config: {
              expression: "3 × (2 + 5)",
              parenthesizedSegment: {
                start: 4,
                end: 10,
                operation: "2 + 5",
                result: 7,
              },
              correctAnswer: 21,
              question: "Why do parentheses win over everything?",
            },
            explanation: `Correct! Parentheses are like an ambulance: they have absolute priority!
            
            1. First, we solve what's inside the parentheses: **2 + 5 = 7**.
            2. The expression becomes: **3 × 7**.
            3. Finally, we multiply: **3 × 7 = 21**.`
          }
        ]
      },
      {
        id: 'pemdas-n4',
        title: 'Level 4: Exponents - The New Power',
        xp: 125,
        steps: [
          {
            type: 'interactive',
            widgetId: 'pemdas-exponents-priority',
            title: "The Power of Exponents",
            content: "Solve **4 + 3²**. Which operation has the highest priority here?",
            config: {
              expression: "4 + 3²",
              exponentSegment: {
                base: 3,
                power: 2,
                result: 9,
              },
              correctAnswer: 13,
              question: "Do you see the small number above? That means 'power' and comes BEFORE + - × ÷",
              pemdasHierarchy: ['PARENTHESES', 'EXPONENTS', 'MULTIPLICATION / DIVISION', 'ADDITION / SUBTRACTION']
            },
            correctAnswer: 13,
            explanation: `Magnificent! Exponents are the next priority after parentheses.
            
            1. First, we solve the exponent: **3² = 3 × 3 = 9**.
            2. The expression becomes: **4 + 9**.
            3. Finally, we add: **4 + 9 = 13**.`
          }
        ]
      },
      {
        id: 'pemdas-n5',
        title: 'Level 5: Complex Parentheses with Multiple Operations',
        xp: 150,
        steps: [
          {
            type: 'interactive',
            widgetId: 'pemdas-complex-parentheses',
            title: "Parentheses Duel: Solve both!",
            content: `Solve **(5 + 3) × (4 - 1)**. Click on the group of parentheses you want to solve first.`,
            config: {
              expression: "(5 + 3) × (4 - 1)",
              parenthesesGroupA: {
                id: 'A',
                operation: "5 + 3",
                result: 8,
                color: 'blue-500',
              },
              parenthesesGroupB: {
                id: 'B',
                operation: "4 - 1",
                result: 3,
                color: 'red-500',
              },
              mainOperation: "×",
              correctAnswer: 24,
              question: "Inside each parenthesis, what PEMDAS rules would you apply?",
            },
            correctAnswer: 24,
            explanation: `Fantastic! You have solved both groups of parentheses and the final operation.
            
            You can solve the parentheses in any order because they are independent.
            1.  **Group A:** (5 + 3) = 8
            2.  **Group B:** (4 - 1) = 3
            3.  The final expression is: **8 × 3 = 24** (or 3 × 8 = 24).`
          }
        ]
      }
    ]
  },
  {
    id: 'math-gcd',
    title: 'The Secret of the Greatest Common Divisor (GCD)',
    subject: 'math',
    description: 'Unravel the secrets of the GCD and discover how it helps simplify problems.',
    icon: MathIcon,
    lessons: [
      {
        id: 'gcd-n1',
        title: 'Level 1: Basic Concept with Physical Objects',
        xp: 50,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-basic-objects',
            title: "Grouping Objects: Find the GCD",
            content: "You have 12 blue circles and 18 red squares. Find the largest box size that can group ALL circles and ALL squares without any leftovers. Drag 'boxes' to group the objects.",
            config: {
              num1: 12,
              num2: 18,
              emoji1: '🔵',
              emoji2: '🟥',
              correctGCD: 6,
              testBoxSizes: [1, 2, 3, 4, 6, 9, 12, 18], // Some options for discovery
            },
            correctAnswer: 6,
            explanation: `Correct! 6 exactly divides 12 (12 ÷ 6 = 2 groups) and 18 (18 ÷ 6 = 3 groups)! It's the largest common divisor.`
          }
        ]
      },
      {
        id: 'gcd-n2',
        title: 'Level 2: Three Sets of Objects',
        xp: 75,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-three-sets',
            title: "Three Groups, One Box Size",
            content: `Now you have three types of objects: **16 circles, 24 squares, and 32 triangles**. Find the largest box size that can group ALL three types evenly.`,
            config: {
              num1: 16,
              num2: 24,
              num3: 32,
              emoji1: '🟢',
              emoji2: '🟨',
              emoji3: '🔺',
              correctGCD: 8,
            },
            correctAnswer: 8,
            explanation: `Excellent! The GCD of 16, 24, and 32 is 8.
            
**Divisors of 16**: 1, 2, 4, **8**, 16
**Divisors of 24**: 1, 2, 3, 4, 6, **8**, 12, 24
**Divisors of 32**: 1, 2, 4, **8**, 16, 32
**Common Divisors**: 1, 2, 4, **8**
The **Largest Common Divisor** is 8.
            
**Reflection:** We can use boxes of size 8 for all three! (16÷8=2, 24÷8=3, 32÷8=4).`
          }
        ]
      },
      {
        id: 'gcd-n3',
        title: 'Level 3: Larger Numbers and the Intuitive Method',
        xp: 100,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-larger-numbers',
            title: "Finding GCD for Bigger Numbers",
            content: `We need to find the GCD of **36 and 48**. Visualizing all objects would be too much! Let's learn a faster way: start checking from the smaller number's divisors, downwards.`,
            config: {
              num1: 36,
              num2: 48,
              correctGCD: 12,
              guidedSteps: [36, 18, 12], // Divisors to suggest checking
            },
            correctAnswer: 12,
            explanation: `You found it! 12 is the GCD of 36 and 48.
            
1.  Is 36 a divisor of 48? No (48 ÷ 36 = 1.33).
2.  Try 18 (36 ÷ 2). Is 18 a divisor of 36 (36 ÷ 18 = 2 ✓) and 48 (48 ÷ 18 = 2.66 ✗)? No.
3.  Try 12 (36 ÷ 3). Is 12 a divisor of 36 (36 ÷ 12 = 3 ✓) and 48 (48 ÷ 12 = 4 ✓)? Yes!
            
Since 12 is the first common divisor you found by checking downwards from the smaller number's divisors, it must be the **Greatest Common Divisor**!`
          }
        ]
      },
      {
        id: 'gcd-n4',
        title: 'Level 4: Introduction to Prime Factors',
        xp: 125,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-prime-factors',
            title: "GCD with Prime Factors: The Building Blocks",
            content: `Let's find the GCD of **24 and 60** using their prime factors. Drag the common prime factors to the "Common Factors" area.`,
            config: {
              num1: 24,
              num2: 60,
              primeFactors1: [2, 2, 2, 3], // 24 = 2^3 * 3^1
              primeFactors2: [2, 2, 3, 5], // 60 = 2^2 * 3^1 * 5^1
              correctGCD: 12, // 2*2*3 = 12
              explanationText: `You got it! 2, 2, and 3 are the common prime factors. Their product (2 × 2 × 3 = 12) is the GCD.
              
**Rule:** The GCD is the product of the common prime factors, each raised to the lowest power it appears in either factorization.
              `
            },
            correctAnswer: 12,
            explanation: `You got it! 2, 2, and 3 are the common prime factors. Their product (2 × 2 × 3 = 12) is the GCD.
            
**Rule:** The GCD is the product of the common prime factors, each raised to the lowest power it appears in either factorization.`
          }
        ]
      },
      {
        id: 'gcd-n5',
        title: 'Level 5: Prime Factors with Exponents',
        xp: 150,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-exponents',
            title: "GCD with Exponents: The Power Play",
            content: `Find the GCD of **72 and 108** using prime factorization with exponents. Select the *minimum* exponent for each common prime factor.`,
            config: {
              num1: 72,
              num2: 108,
              factorsExp1: [{prime: 2, exponent: 3}, {prime: 3, exponent: 2}], // 72 = 2^3 * 3^2
              factorsExp2: [{prime: 2, exponent: 2}, {prime: 3, exponent: 3}], // 108 = 2^2 * 3^3
              commonPrimes: [2, 3],
              correctGCD: 36, // 2^2 * 3^2 = 4 * 9 = 36
              question: "Why do we take the SMALLEST exponent for each common prime factor?",
            },
            correctAnswer: 36,
            explanation: `That's correct! The GCD of 72 and 108 is 36.
            
            72 = 2³ × 3²
            108 = 2² × 3³
            
            For common prime factor 2, the minimum exponent is 2 (2²).
            For common prime factor 3, the minimum exponent is 2 (3²).
            
            GCD = 2² × 3² = 4 × 9 = 36.
            
            **Why the smallest exponent?** Because the GCD must divide BOTH numbers. If you take 2³ (8), it doesn't divide 108 evenly (108 ÷ 8 = 13.5). The GCD can only include factors that are present in *all* numbers.`
          }
        ]
      },
      {
        id: 'gcd-n6',
        title: 'Level 6: Euclidean Algorithm - Part One',
        xp: 180,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-euclidean-algorithm',
            title: "The Euclidean Algorithm: Successive Division",
            content: `Discover the GCD of **48 and 18** using the powerful Euclidean Algorithm. It's like peeling an onion, layer by layer, until you reach the core!`,
            config: {
              num1: 48,
              num2: 18,
              correctGCD: 6,
              steps: [
                { dividend: 48, divisor: 18, quotient: 2, remainder: 12 },
                { dividend: 18, divisor: 12, quotient: 1, remainder: 6 },
                { dividend: 12, divisor: 6, quotient: 2, remainder: 0 },
              ],
              predictionQuestion: "How many steps (divisions) will it take to find the GCD of 48 and 18?",
              predictionAnswer: 3, // Initial division + 2 more steps
            },
            correctAnswer: 6,
            explanation: `Bingo! The GCD of 48 and 18 is 6.
            
            1.  48 ÷ 18 = 2 remainder 12
            2.  18 ÷ 12 = 1 remainder 6
            3.  12 ÷ 6 = 2 remainder 0
            
            The last non-zero remainder (or the last divisor before a remainder of 0) is the GCD! This process is efficient even for very large numbers.`
          }
        ]
      },
      {
        id: 'gcd-n7',
        title: 'Level 7: Euclidean Algorithm with Special Cases',
        xp: 200,
        steps: [
          {
            type: 'interactive',
            widgetId: 'gcd-euclidean-algorithm',
            title: "Euclidean Algorithm: When One Divides the Other",
            content: `Let's find the GCD of **170 and 34**. Sometimes, the algorithm is very quick!`,
            config: {
              num1: 170,
              num2: 34,
              correctGCD: 34,
              steps: [
                { dividend: 170, divisor: 34, quotient: 5, remainder: 0 },
              ],
              predictionQuestion: "For 56 and 8, how many steps (divisions) will you need to find the GCD?",
              predictionAnswer: 1,
            },
            correctAnswer: 34,
            explanation: `Excellent! The GCD of 170 and 34 is 34.
            
            1.  170 ÷ 34 = 5 remainder 0
            
            **Rule:** If one number divides the other exactly (remainder is 0 in the first step), the smaller number is the GCD!
            
            For 56 and 8, it would be 56 ÷ 8 = 7 remainder 0. So, only **1 step** and the GCD is 8.`
          }
        ]
      },
    ]
  }
];
