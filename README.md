# Spark Edu — Interactive Math & Geometry Micro-Learning App

An interactive web platform built with **React 19, TypeScript, and Vite** featuring micro-lessons, instant feedback, and **30+ custom interactive widgets** designed to help students build intuition in mathematics and geometry through visual problem-solving.

## Interactive Widget Modules (`components/`)
- **Proportions & Modeling:** `MachineWidget`, `ComparisonTableWidget`, `CompoundSliderWidget`, `LinkedProportionWidget`, `ProportionEquationWidget`, `SliderInputWidget`, `ErrorMarginWidget`, `IdentifyFakeWidget`.
- **Area, Perimeter & Optimization:** `GridAreaPerimeterDiscoveryWidget`, `GridAreaPerimeterHolesWidget`, `AreaPerimeterVariationWidget`, `FixedAreaPerimeterDiscoveryWidget`, `PerimeterAreaOptimizationWidget`, `PerimeterOptimizationWidget`.
- **Geometric Reflections:** `SimpleReflectionPointWidget`, `ShapeReflectionYAxisWidget`, `DiagonalReflectionWidget`, `ArbitraryLineReflectionWidget`, `ArbitraryLineShapeReflectionWidget`, `ObliqueLineReflectionWidget`.
- **Order of Operations (PEMDAS):** `PemdasMultiSumDiscoveryWidget`, `PemdasDivSubPriorityWidget`, `PemdasParenthesesDiscoveryWidget`, `PemdasExponentsPriorityWidget`, `PemdasComplexParenthesesWidget`.
- **GCD & Number Theory:** `GCDBasicObjectsWidget`, `GCDThreeSetsWidget`, `GCDLargerNumbersWidget`, `GCDPrimeFactorsWidget`, `GCDExponentsWidget`, `GCDEuclideanAlgorithmWidget`.

## Project Structure
- `App.tsx`, `index.tsx`, `types.ts` — App entry point, routing, and TypeScript models.
- `screens/` — `LoginScreen`, `DashboardScreen`, `LessonScreen`, `LessonCompleteScreen`.
- `context/AuthContext.tsx` & `data/db.ts` — Local session state and lesson definitions.
- `components/` — Reusable UI elements and interactive math/geometry widgets.

## Tech Stack
- React 19, TypeScript, Vite 6, HTML5/CSS3

## Run Locally
```powershell
npm install
Copy-Item .env.example .env.local   # optional: add your own GEMINI_API_KEY
npm run dev
```

## Author
**Esteban Garnica Mateus** — Physicist · Junior Data Analyst & Process Automation  
[Portfolio](https://estebangarnicamateus.github.io/) · [LinkedIn](https://www.linkedin.com/in/esteban-garnica-mateus/) · [GitHub](https://github.com/EstebanGarnicaMateus)
