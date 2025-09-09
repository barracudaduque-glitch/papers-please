import React from 'react';
import { Applicant, Discrepancy } from '../types';
import { Document } from './Document';
import { InterrogationPanel } from './InterrogationPanel';
import { ManualBook } from './ManualBook';
import { User, Clock, AlertTriangle, Eye, MessageSquare, Search, FileText, Zap } from 'lucide-react';

interface InspectionDeskProps {
  applicant: Applicant | null;
  selectedDocument: string | null;
  foundDiscrepancies: Discrepancy[];
  selectedDiscrepancies: Discrepancy[];
  gameMode: 'inspection' | 'interrogation' | 'decision';
  highlightedFields: string[];
  comparedFields: string[];
  verificationMode: boolean;
  selectedFieldsForVerification: Array<{field: string, value: string, documentId: string}>;
  currentRules: string[];
  day: number;
  onDocumentSelect: (documentId: string) => void;
  onFindDiscrepancy: (discrepancy: Discrepancy) => void;
  onFieldClick: (field: string, value: string, documentId: string) => void;
  onStartInterrogation: () => void;
  onQuestionAsked: (question: string, expectedAnswer: string) => void;
  onEndInterrogation: () => void;
  onToggleVerification: () => void;
  onCorroborateDiscrepancies: () => void;
}

export function InspectionDesk({ 
  applicant, 
  selectedDocument, 
  foundDiscrepancies,
  selectedDiscrepancies,
  gameMode,
  highlightedFields,
  comparedFields,
  verificationMode,
  selectedFieldsForVerification,
  currentRules,
  day,
  onDocumentSelect,
  onFindDiscrepancy,
  onFieldClick,
  onStartInterrogation,
  onQuestionAsked,
  onEndInterrogation,
  onToggleVerification,
  onCorroborateDiscrepancies
}: InspectionDeskProps) {
  if (!applicant) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-green-400 text-xl typewriter tracking-wider">
          ESPERANDO AL SIGUIENTE SOLICITANTE...
        </div>
        <ManualBook currentRules={currentRules} day={day} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 p-4 animate-fade-in">
      {/* Applicant Info Panel */}
      <div className="booth-panel p-4 mb-4 border-2 border-gray-600 animate-slide-down">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gray-600 border border-gray-500 overflow-hidden animate-pulse-subtle">
              <img 
                src={applicant.profileImage} 
                alt={applicant.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-green-400 typewriter">
              <h2 className="text-lg font-bold tracking-wider">{applicant.name}</h2>
              <p className="text-sm text-gray-400 flex items-center space-x-2">
                <Clock size={12} />
                <span>ESPERANDO INSPECCIÓN</span>
              </p>
              <p className="text-xs text-yellow-400">
                Nacionalidad: {applicant.nationality} | Estado: {
                  applicant.mood === 'calm' ? 'CALMADO' : 
                  applicant.mood === 'nervous' ? 'NERVIOSO' :
                  applicant.mood === 'angry' ? 'MOLESTO' : 'SOSPECHOSO'
                }
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleVerification}
              className={`px-3 py-1 text-xs font-mono tracking-wider flex items-center space-x-1 transition-all duration-300 ${
                verificationMode 
                  ? 'bg-blue-700 hover:bg-blue-600 text-white border-2 border-blue-500 animate-pulse-glow' 
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300 border border-gray-500'
              }`}
            >
              <Search size={12} />
              <span>{verificationMode ? 'VERIFICANDO' : 'VERIFICAR'}</span>
            </button>
            {verificationMode && selectedFieldsForVerification.length > 0 && (
              <button
                onClick={onCorroborateDiscrepancies}
                className="bg-yellow-700 hover:bg-yellow-600 text-white px-3 py-1 text-xs font-mono tracking-wider flex items-center space-x-1 animate-bounce-subtle"
              >
                <AlertTriangle size={12} />
                <span>CORROBORAR ({selectedFieldsForVerification.length})</span>
              </button>
            )}
            <div className="text-yellow-400 flex items-center space-x-2">
              <Eye size={16} />
              <span className="text-xs typewriter">
                {gameMode === 'inspection' ? 'INSPECCIONAR' : 
                 gameMode === 'interrogation' ? 'INTERROGANDO' : 'DECIDIR'}
              </span>
            </div>
          </div>
          {foundDiscrepancies.length > 0 && gameMode === 'inspection' && (
            <button
              onClick={onStartInterrogation}
              className="bg-yellow-700 hover:bg-yellow-600 text-white px-3 py-1 text-xs font-mono tracking-wider flex items-center space-x-1 animate-bounce-subtle"
            >
              <MessageSquare size={12} />
              <span>INTERROGAR</span>
            </button>
          )}
        </div>
      </div>

      {/* Status Panel */}
      {gameMode === 'inspection' && foundDiscrepancies.length > 0 && (
        <div className="bg-red-900/20 border-2 border-red-600 p-4 mb-4 animate-slide-up">
          <div className="flex items-center space-x-2 text-red-400 mb-3">
            <AlertTriangle size={20} />
            <h3 className="font-bold text-sm tracking-widest">DISCREPANCIAS DETECTADAS</h3>
            <span className="text-xs bg-red-600 px-2 py-1 rounded">
              {foundDiscrepancies.length}
            </span>
          </div>
          <div className="space-y-2">
            {foundDiscrepancies.map((discrepancy, index) => (
              <div key={discrepancy.id} className="bg-red-800/30 border border-red-600 p-2">
                <p className="text-red-200 text-xs font-mono">
                  {index + 1}. {discrepancy.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Verification Panel */}
      {verificationMode && gameMode === 'inspection' && (
        <div className="bg-blue-900/20 border-2 border-blue-600 p-4 mb-4 animate-slide-up">
          <div className="flex items-center space-x-2 text-blue-400 mb-3">
            <Zap size={20} />
            <h3 className="font-bold text-sm tracking-widest">MODO VERIFICACIÓN CRUZADA</h3>
            <span className="text-xs bg-blue-600 px-2 py-1 rounded">ACTIVO</span>
          </div>
          <div className="bg-blue-800/30 p-3 border border-blue-600">
            <p className="text-blue-200 text-xs font-mono mb-2">
              INSTRUCCIONES: Selecciona campos sospechosos y presiona CORROBORAR para verificar discrepancias.
            </p>
            <p className="text-blue-200 text-xs font-mono">
              Campos seleccionados: {selectedFieldsForVerification.length}
            </p>
          </div>
        </div>
      )}

      {/* Interrogation Panel */}
      {gameMode === 'interrogation' && (
        <InterrogationPanel
          applicant={applicant}
          selectedDiscrepancies={foundDiscrepancies}
          onQuestionAsked={onQuestionAsked}
          onEndInterrogation={onEndInterrogation}
        />
      )}

      {/* Decision Summary */}
      {gameMode === 'decision' && (
        <div className="bg-blue-900/20 border-2 border-blue-600 p-4 mb-4 animate-slide-up">
          <h3 className="text-blue-400 font-bold text-sm tracking-widest mb-3">RESUMEN DE INSPECCIÓN</h3>
          <div className="space-y-2 text-xs">
            <p className="text-blue-200">
              Discrepancias encontradas: {foundDiscrepancies.length}
            </p>
            <p className="text-blue-200">
              Interrogatorio realizado: {applicant.hasBeenQuestioned ? 'SÍ' : 'NO'}
            </p>
            {Object.keys(applicant.responses).length > 0 && (
              <div className="mt-2">
                <p className="text-blue-200 mb-1">Respuestas obtenidas:</p>
                <div className="bg-gray-800/50 p-2 border border-gray-600">
                  {Object.entries(applicant.responses).map(([q, a], i) => (
                    <p key={i} className="text-white text-xs font-mono">• {a}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Documents Layout */}
      <div className="flex flex-wrap justify-center gap-6 mb-6">
        {applicant.documents.map((document) => (
          <Document
            key={document.id}
            document={document}
            isSelected={selectedDocument === document.id}
            onClick={() => onDocumentSelect(document.id)}
            onFieldClick={(field, value) => onFieldClick(field, value, document.id)}
            highlightedFields={highlightedFields}
            comparisonMode={verificationMode}
            comparedFields={comparedFields}
          />
        ))}
      </div>

      {/* Inspection Notes */}
      <div className="booth-panel border-yellow-600 p-3 animate-slide-up">
        <div className="flex items-center space-x-2 text-yellow-400 mb-3">
          <AlertTriangle size={20} />
          <h3 className="font-bold typewriter tracking-wider">MANUAL DEL INSPECTOR</h3>
        </div>
        <ul className="text-yellow-200 text-xs space-y-1 typewriter">
          <li>• REVISAR TODOS LOS DOCUMENTOS CUIDADOSAMENTE</li>
          <li>• VERIFICAR FECHAS DE VENCIMIENTO</li>
          <li>• COMPARAR NOMBRES ENTRE DOCUMENTOS</li>
          <li>• CONFIRMAR DOCUMENTOS REQUERIDOS</li>
          <li>• INTERROGAR CUANDO SEA NECESARIO</li>
          <li>• APROBAR O DENEGAR SEGÚN EVIDENCIA</li>
        </ul>
      </div>

      {/* Manual Book */}
      <ManualBook currentRules={currentRules} day={day} />
    </div>
  );
}