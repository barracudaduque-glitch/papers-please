import React from 'react';
import { Calendar, Star, Users, AlertTriangle, Shield, Clock, DollarSign } from 'lucide-react';

interface GameHeaderProps {
  score: number;
  day: number;
  processedCount: number;
  dailyQuota: number;
  timeRemaining: number;
  salary: number;
  penalties: number;
  currentRules: string[];
}

export function GameHeader({ 
  score, 
  day, 
  processedCount, 
  dailyQuota, 
  timeRemaining, 
  salary, 
  penalties, 
  currentRules 
}: GameHeaderProps) {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const getCurrentDate = () => {
    const today = new Date();
    return today.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };
  return (
    <div className="booth-panel border-b-4 border-gray-600 p-4">
      <div className="max-w-7xl mx-auto typewriter">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <div className="official-seal w-12 h-12 rounded-full flex items-center justify-center">
              <Shield size={20} className="text-yellow-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-green-400 tracking-widest">
                PUESTO DE CONTROL MIGRATORIO
              </h1>
              <p className="text-xs text-gray-400 tracking-widest">MINISTERIO DE ADMISIÓN</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-red-400 tracking-widest">
              GLORIA A ARSTOTZKA
            </div>
            <div className="text-xs text-gray-400">
              MAYOR GLORIA AL ESTADO
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-2 mb-3">
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <Calendar className="text-blue-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">FECHA</p>
              <p className="font-bold text-xs">{getCurrentDate()}</p>
            </div>
          </div>
          
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <Calendar className="text-blue-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">DÍA</p>
              <p className="font-bold">{day}</p>
            </div>
          </div>
          
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <Star className="text-yellow-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">PUNTOS</p>
              <p className="font-bold">{score}</p>
            </div>
          </div>
          
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <Clock className="text-yellow-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">TIEMPO</p>
              <p className="font-bold">{formatTime(timeRemaining)}</p>
            </div>
          </div>
          
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <Users className="text-green-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">CUOTA</p>
              <p className="font-bold">{processedCount}/{dailyQuota}</p>
            </div>
          </div>
          
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <DollarSign className="text-green-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">SALARIO</p>
              <p className="font-bold">${salary}</p>
            </div>
          </div>
          
          <div className="bg-gray-800 border border-gray-600 p-2 flex items-center space-x-2">
            <AlertTriangle className="text-red-400" size={16} />
            <div className="text-white text-sm">
              <p className="text-xs text-gray-400">MULTAS</p>
              <p className="font-bold">${penalties}</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-900/30 border border-yellow-600 p-2">
          <div className="flex items-center space-x-2 text-yellow-400 mb-2">
            <AlertTriangle size={14} />
            <h3 className="font-bold text-xs tracking-widest">REGULACIONES VIGENTES</h3>
          </div>
          <ul className="text-yellow-200 text-xs space-y-1">
            {currentRules.map((rule, index) => (
              <li key={index} className="tracking-wide">• {rule.toUpperCase()}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}