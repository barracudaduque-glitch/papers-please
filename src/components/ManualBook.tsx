import React, { useState } from 'react';
import { Book, ChevronDown, ChevronRight, AlertTriangle, Shield, Users, Calendar, FileText, Eye } from 'lucide-react';

interface ManualBookProps {
  currentRules: string[];
  day: number;
}

export function ManualBook({ currentRules, day }: ManualBookProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const manualSections = [
    {
      id: 'basic-rules',
      title: 'REGLAS BÁSICAS',
      icon: <Shield size={16} />,
      content: [
        'Todos los extranjeros deben presentar pasaporte válido',
        'Permiso de entrada requerido para no ciudadanos',
        'Verificar fechas de vencimiento en todos los documentos',
        'Los nombres deben coincidir exactamente entre documentos',
        'Las fechas de nacimiento deben ser idénticas en todos los documentos',
        'Las nacionalidades deben coincidir entre documentos'
      ]
    },
    {
      id: 'work-permits',
      title: 'PERMISOS DE TRABAJO',
      icon: <Users size={16} />,
      content: [
        'Visa de trabajo requerida para propósito laboral',
        'Verificar empleador en documentos de trabajo',
        'Ciudadanos de Arstotzka exentos de visa de trabajo'
      ]
    },
    {
      id: 'vaccination',
      title: 'CERTIFICADOS DE VACUNACIÓN',
      icon: <FileText size={16} />,
      content: [
        'Requerido para ciudadanos de Kolechia y Republia',
        'Verificar fechas de vacunación válidas',
        'Certificado debe estar firmado por autoridad médica'
      ]
    },
    {
      id: 'inspection-guide',
      title: 'GUÍA DE INSPECCIÓN',
      icon: <Eye size={16} />,
      content: [
        '1. Activar modo VERIFICACIÓN para comparar documentos',
        '2. Hacer clic en campos sospechosos para verificar',
        '3. Buscar inconsistencias en nombres, fechas y nacionalidades',
        '4. Verificar documentos faltantes según propósito',
        '5. Interrogar cuando encuentres discrepancias',
        '6. Tomar decisión basada en evidencia encontrada'
      ]
    }
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Manual Book */}
      <div className={`transition-all duration-500 ${isOpen ? 'w-96 h-96' : 'w-16 h-16'}`}>
        {isOpen ? (
          <div className="bg-amber-900 border-4 border-amber-700 shadow-2xl transform rotate-0 transition-all duration-500 h-full">
            {/* Book Header */}
            <div 
              className="bg-amber-800 border-b-2 border-amber-600 p-3 cursor-pointer flex items-center justify-between"
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center space-x-2">
                <Book size={20} className="text-amber-200" />
                <h3 className="text-amber-200 font-bold text-sm typewriter tracking-wider">
                  MANUAL DEL INSPECTOR
                </h3>
              </div>
              <ChevronDown size={16} className="text-amber-200" />
            </div>

            {/* Book Content */}
            <div className="p-4 h-full overflow-y-auto bg-amber-50 text-amber-900">
              <div className="mb-4 text-center">
                <div className="official-seal w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <Shield size={20} className="text-yellow-900" />
                </div>
                <h2 className="font-bold text-lg typewriter">GLORIA A ARSTOTZKA</h2>
                <p className="text-xs text-amber-700">DÍA {day} - REGULACIONES VIGENTES</p>
              </div>

              {/* Current Rules */}
              <div className="mb-4 bg-red-100 border-2 border-red-400 p-3">
                <div className="flex items-center space-x-2 text-red-600 mb-2">
                  <AlertTriangle size={14} />
                  <h4 className="font-bold text-xs typewriter">REGLAS ACTIVAS HOY</h4>
                </div>
                <ul className="text-red-700 text-xs space-y-1">
                  {currentRules.map((rule, index) => (
                    <li key={index} className="typewriter">• {rule}</li>
                  ))}
                </ul>
              </div>

              {/* Manual Sections */}
              {manualSections.map((section) => (
                <div key={section.id} className="mb-3 border border-amber-300">
                  <div 
                    className="bg-amber-200 p-2 cursor-pointer flex items-center justify-between hover:bg-amber-300 transition-colors"
                    onClick={() => toggleSection(section.id)}
                  >
                    <div className="flex items-center space-x-2">
                      {section.icon}
                      <span className="font-bold text-xs typewriter">{section.title}</span>
                    </div>
                    {openSections[section.id] ? 
                      <ChevronDown size={14} /> : 
                      <ChevronRight size={14} />
                    }
                  </div>
                  
                  {openSections[section.id] && (
                    <div className="p-3 bg-white animate-slide-down">
                      <ul className="text-xs space-y-1 typewriter">
                        {section.content.map((item, index) => (
                          <li key={index} className="text-amber-800">• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Footer */}
              <div className="mt-4 text-center text-xs text-amber-600 typewriter">
                <p>MINISTERIO DE ADMISIÓN</p>
                <p>REPÚBLICA DE ARSTOTZKA</p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-amber-900 border-4 border-amber-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center animate-bounce-subtle"
          >
            <Book size={24} className="text-amber-200" />
          </button>
        )}
      </div>
    </div>
  );
}