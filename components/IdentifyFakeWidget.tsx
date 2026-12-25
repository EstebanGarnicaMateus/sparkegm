
import React from 'react';
import { IdentifyFakeTable } from '../types'; // Assuming types.ts has this now

interface IdentifyFakeWidgetProps {
  tables: IdentifyFakeTable[];
  onSelect: (selection: string | null) => void;
  currentSelection: string | null;
}

const IdentifyFakeWidget: React.FC<IdentifyFakeWidgetProps> = ({ tables, onSelect, currentSelection }) => {

  const renderTableCard = (table: IdentifyFakeTable) => (
    <div 
      key={table.id}
      className={`p-4 rounded-card border-2 flex flex-col items-center transition-all duration-200 
        ${currentSelection === table.id ? 'border-brand-primary bg-brand-secondary' : 'border-neutral-border bg-white hover:border-brand-primary'}`}
      onClick={() => onSelect(table.id)}
    >
      <h3 className="font-bold text-neutral-text text-lg mb-3">Table {table.id}</h3>
      <div className="w-full text-center">
        <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-neutral-text_muted border-b pb-2 mb-2">
          <span>Input</span>
          <span>Output</span>
        </div>
        {table.data.map((row, index) => (
          <div key={index} className="grid grid-cols-2 gap-2 text-base text-neutral-text py-1">
            <span>{row.input}</span>
            <span>{row.output}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col space-y-4 md:flex-row md:flex-wrap md:space-x-4 md:space-y-0 w-full max-w-2xl mx-auto justify-center">
      {tables.map(renderTableCard)}
    </div>
  );
};

export default IdentifyFakeWidget;