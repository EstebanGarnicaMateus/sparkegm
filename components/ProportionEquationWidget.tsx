
import React, { useRef, useEffect } from 'react';
import { ProportionEquationConfig } from '../types';

// Declare KaTeX globally, assuming it's loaded via CDN in index.html
declare global {
  interface Window {
    katex: any;
  }
}

interface ProportionEquationWidgetProps extends ProportionEquationConfig {
  onUpdateVariableInput: (value: string) => void;
  variableInput: string;
}

const ProportionEquationWidget: React.FC<ProportionEquationWidgetProps> = ({
  equationLatex,
  variable,
  onUpdateVariableInput,
  variableInput,
}) => {
  const equationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (equationRef.current && window.katex) {
      try {
        window.katex.render(equationLatex, equationRef.current, {
          throwOnError: false,
          displayMode: true, // Render as a block equation
        });
      } catch (error) {
        console.error("KaTeX rendering error:", error);
        equationRef.current.innerHTML = `<p class="text-red-800">Error rendering the equation.</p><p>${equationLatex}</p>`;
      }
    }
  }, [equationLatex]);

  return (
    <div className="flex flex-col items-center bg-neutral-background_alt p-6 rounded-card border-2 border-dashed border-neutral-border w-full max-w-md mx-auto">
      <div className="w-full mb-6">
        {/* KaTeX equation rendering area */}
        <div 
          ref={equationRef} 
          className="bg-white p-4 rounded-lg border border-neutral-border shadow-sm text-center text-3xl overflow-x-auto"
          aria-label="Proportion equation"
        >
          {/* Equation will be rendered here by KaTeX */}
        </div>
      </div>

      <div className="w-full text-center p-4 bg-white rounded-lg border border-neutral-border shadow-md">
        <p className="text-lg text-neutral-text_muted mb-3 font-semibold">
          What is the value of <span className="font-extrabold text-blue-500">{variable}</span>?
        </p>
        <input 
          type="number" 
          value={variableInput}
          onChange={(e) => onUpdateVariableInput(e.target.value)}
          className="mt-2 text-4xl font-bold text-center w-32 border-b-4 border-brand-primary focus:outline-none bg-transparent"
          placeholder="?"
          aria-label={`Enter the value of ${variable}`}
        />
      </div>
    </div>
  );
};

export default ProportionEquationWidget;