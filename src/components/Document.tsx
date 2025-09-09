import React from 'react';
import { Document as DocumentType } from '../types';
import { Shield, Star, AlertTriangle, Eye, Search } from 'lucide-react';

interface DocumentProps {
  document: DocumentType;
  isSelected?: boolean;
  onClick?: () => void;
  onFieldClick?: (field: string, value: string) => void;
  highlightedFields?: string[];
  comparisonMode?: boolean;
  comparedFields?: string[];
}

export function Document({ 
  document, 
  isSelected, 
  onClick, 
  onFieldClick, 
  highlightedFields = [],
  comparisonMode = false,
  comparedFields = []
}: DocumentProps) {
  const getDocumentColor = (type: string) => {
    switch (type) {
      case 'pasaporte':
        return 'bg-red-900';
      case 'permiso-entrada':
        return 'bg-blue-900';
      case 'visa-trabajo':
        return 'bg-green-900';
      case 'certificado-vacunacion':
        return 'bg-purple-900';
      case 'permiso-trabajo':
        return 'bg-orange-900';
      default:
        return 'bg-gray-900';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getDocumentTitle = (type: string) => {
    switch (type) {
      case 'pasaporte':
        return 'PASAPORTE';
      case 'permiso-entrada':
        return 'PERMISO DE ENTRADA';
      case 'visa-trabajo':
        return 'VISA DE TRABAJO';
      default:
        return 'DOCUMENTO';
    }
  };

  const isFieldHighlighted = (field: string) => {
    return highlightedFields.includes(field);
  };

  const isFieldCompared = (field: string) => {
    return comparedFields.includes(`${document.id}-${field}`);
  };

  const handleFieldClick = (field: string, value: string) => {
    onFieldClick?.(field, value);
  };

  return (
    <div
      className={`
        p-4 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl
        ${isSelected ? 'ring-4 ring-yellow-400 scale-105 shadow-2xl animate-pulse-glow' : ''}
        ${comparisonMode ? 'ring-2 ring-blue-400 animate-comparison-glow' : ''}
        ${getDocumentColor(document.type)} text-white relative overflow-hidden
        document-shadow paper-texture border border-gray-600
        w-80 h-96 typewriter hover:z-10 relative
      `}
      onClick={onClick}
    >
      {/* Document Header */}
      <div className="flex items-center justify-between mb-3 border-b border-white/20 pb-2">
        <div>
          <h3 className="font-bold text-sm tracking-widest">{getDocumentTitle(document.type)}</h3>
          <p className="text-xs opacity-60">REPÚBLICA DE ARSTOTZKA</p>
        </div>
        <div className="official-seal w-8 h-8 rounded-full flex items-center justify-center">
          <Shield size={12} className="text-yellow-900" />
        </div>
      </div>

      {/* Document Content */}
      <div className="space-y-2 text-xs">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-xs opacity-60 tracking-wider">NOMBRE:</p>
            <p 
              className={`font-bold text-sm cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('name') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('name') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('name', document.data.name);
              }}
            >
              {document.data.name}
              {isFieldCompared('name') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-60 tracking-wider">SEXO:</p>
            <p className="font-bold text-sm">{document.data.gender === 'Masculino' ? 'M' : 'F'}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-xs opacity-60 tracking-wider">NACIONALIDAD:</p>
            <p 
              className={`font-bold text-sm cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('nationality') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('nationality') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('nationality', document.data.nationality);
              }}
            >
              {document.data.nationality}
              {isFieldCompared('nationality') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-60 tracking-wider">F. NACIMIENTO:</p>
            <p 
              className={`font-bold text-sm cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('birthDate') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('birthDate') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('birthDate', document.data.birthDate);
              }}
            >
              {formatDate(document.data.birthDate)}
              {isFieldCompared('birthDate') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-2 mt-3">
          <div>
            <p className="text-xs opacity-60 tracking-wider">NÚM. DOCUMENTO:</p>
            <p 
              className={`font-bold text-sm tracking-wider cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('documentNumber') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('documentNumber') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('documentNumber', document.data.documentNumber);
              }}
            >
              {document.data.documentNumber}
              {isFieldCompared('documentNumber') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-xs opacity-60 tracking-wider">F. EMISIÓN:</p>
            <p 
              className={`font-bold text-sm cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('issueDate') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('issueDate') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('issueDate', document.data.issueDate);
              }}
            >
              {formatDate(document.data.issueDate)}
              {isFieldCompared('issueDate') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-60 tracking-wider">F. VENCIMIENTO:</p>
            <p 
              className={`font-bold text-sm cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 relative ${
                isFieldHighlighted('expiryDate') ? 'ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('expiryDate') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('expiryDate', document.data.expiryDate);
              }}
            >
              {formatDate(document.data.expiryDate)}
              {isFieldCompared('expiryDate') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
        </div>

        {document.data.purpose && (
          <div>
            <p className="text-xs opacity-60 tracking-wider">PROPÓSITO:</p>
            <p 
              className={`font-bold text-sm cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('purpose') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('purpose') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('purpose', document.data.purpose);
              }}
            >
              {document.data.purpose}
              {isFieldCompared('purpose') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
        )}
        
        {document.data.employer && (
          <div>
            <p className="text-xs opacity-60 tracking-wider">EMPLEADOR:</p>
            <p 
              className={`font-bold text-xs cursor-pointer hover:bg-white/20 p-1 rounded transition-all duration-200 hover:scale-105 ${
                isFieldHighlighted('employer') ? 'bg-red-500/30 ring-1 ring-red-400' : ''
              } ${
                isFieldCompared('employer') ? 'bg-blue-500/30 ring-2 ring-blue-400 animate-field-match' : ''
              } relative`}
              onClick={(e) => {
                e.stopPropagation();
                handleFieldClick('employer', document.data.employer);
              }}
            >
              {document.data.employer}
              {isFieldCompared('employer') && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Security Features */}
      <div className="absolute bottom-4 right-4 opacity-30 hover:opacity-60 transition-opacity">
        <div className="w-12 h-12 border border-white/40 rounded flex items-center justify-center">
          <Star size={16} />
        </div>
      </div>

      {/* Verification Tools */}
      {isSelected && (
        <div className="absolute top-2 right-2 flex space-x-1">
          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center animate-bounce">
            <Eye size={12} className="text-yellow-900" />
          </div>
          {comparisonMode && (
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
              <Search size={12} className="text-blue-900" />
            </div>
          )}
        </div>
      )}

      {/* Document Border Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-1 border border-white/10"></div>
      </div>
    </div>
  );
}