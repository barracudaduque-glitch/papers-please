import React from 'react';
import { Discrepancy } from '../types';
import { AlertTriangle, X } from 'lucide-react';

interface DiscrepancyPanelProps {
  discrepancies: Discrepancy[];
  selectedDiscrepancies: Discrepancy[];
  onToggleDiscrepancy: (discrepancy: Discrepancy) => void;
  onClearAll: () => void;
}

export function DiscrepancyPanel({ 
  discrepancies, 
  selectedDiscrepancies, 
  onToggleDiscrepancy,
  onClearAll 
}: DiscrepancyPanelProps) {
  if (discrepancies.length === 0) {
    return null;
  }

  return (
    <div className="bg-red-900/20 border-2 border-red-600 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2 text-red-400">
          <AlertTriangle size={20} />
          <h3 className="font-bold text-sm tracking-widest">DISCREPANCIAS DETECTADAS</h3>
        </div>
        <button
          onClick={onClearAll}
          className="text-red-400 hover:text-red-300 text-xs"
        >
          <X size={16} />
        </button>
      </div>
      
      <div className="space-y-2">
        {discrepancies.map((discrepancy) => {
          const isSelected = selectedDiscrepancies.some(d => d.id === discrepancy.id);
          return (
            <div
              key={discrepancy.id}
              className={`p-2 border cursor-pointer transition-colors ${
                isSelected 
                  ? 'bg-red-800/50 border-red-400' 
                  : 'bg-red-900/30 border-red-600 hover:bg-red-800/30'
              }`}
              onClick={() => onToggleDiscrepancy(discrepancy)}
            >
              <div className="flex items-center justify-between">
                <p className="text-red-200 text-xs font-mono">
                  {discrepancy.description.toUpperCase()}
                </p>
                <span className={`text-xs px-2 py-1 rounded ${
                  discrepancy.severity === 'major' 
                    ? 'bg-red-600 text-white' 
                    : 'bg-yellow-600 text-white'
                }`}>
                  {discrepancy.severity === 'major' ? 'GRAVE' : 'MENOR'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      
      {selectedDiscrepancies.length > 0 && (
        <div className="mt-3 p-2 bg-red-800/30 border border-red-500">
          <p className="text-red-200 text-xs font-mono">
            {selectedDiscrepancies.length} DISCREPANCIA(S) SELECCIONADA(S)
          </p>
        </div>
      )}
    </div>
  );
}