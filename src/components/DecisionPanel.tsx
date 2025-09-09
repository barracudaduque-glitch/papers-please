import React from 'react';
import { CheckCircle, XCircle, ArrowRight, Stamp } from 'lucide-react';

interface DecisionPanelProps {
  onApprove: () => void;
  onDeny: () => void;
  onNext: () => void;
  showResult?: boolean;
  isCorrect?: boolean;
  message?: string;
}

export function DecisionPanel({ onApprove, onDeny, onNext, showResult, isCorrect, message }: DecisionPanelProps) {
  if (showResult) {
    return (
      <div className="fixed bottom-0 left-0 right-0 booth-panel border-t-2 border-gray-600 p-4">
        <div className="max-w-4xl mx-auto typewriter">
          <div className={`flex items-center space-x-4 mb-4 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-white text-xs ${isCorrect ? 'stamp-approved' : 'stamp-denied'}`}>
              {isCorrect ? 'APROBADO' : 'DENEGADO'}
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-wider">
                {isCorrect ? 'DECISIÓN CORRECTA' : 'DECISIÓN INCORRECTA'}
              </h3>
              <p className="text-sm text-gray-300 tracking-wide">{message}</p>
            </div>
          </div>
          
          <button
            onClick={onNext}
            className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-3 border border-gray-500 flex items-center space-x-2 transition-colors typewriter tracking-wider"
          >
            <ArrowRight size={20} />
            <span>SIGUIENTE SOLICITANTE</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 booth-panel border-t-2 border-gray-600 p-6">
      <div className="max-w-4xl mx-auto flex justify-center space-x-8">
        <button
          onClick={onApprove}
          className="bg-green-700 hover:bg-green-600 text-white px-12 py-6 border-2 border-green-600 flex flex-col items-center space-y-2 text-lg font-bold transition-all hover:scale-105 shadow-lg typewriter tracking-widest"
        >
          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center stamp-approved">
            <Stamp size={20} />
          </div>
          <span>APROBAR</span>
        </button>
        
        <button
          onClick={onDeny}
          className="bg-red-700 hover:bg-red-600 text-white px-12 py-6 border-2 border-red-600 flex flex-col items-center space-y-2 text-lg font-bold transition-all hover:scale-105 shadow-lg typewriter tracking-widest"
        >
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center stamp-denied">
            <XCircle size={20} />
          </div>
          <span>DENEGAR</span>
        </button>
      </div>
    </div>
  );
}