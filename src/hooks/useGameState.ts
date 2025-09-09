import { useState, useCallback, useEffect } from 'react';
import { GameState, Applicant, Discrepancy, Citation } from '../types';
import { generateApplicant } from '../data/applicants';
import { gameRules } from '../data/rules';

const initialGameState: GameState = {
  score: 0,
  day: 1,
  currentApplicant: null,
  rules: gameRules.filter(rule => rule.dayIntroduced <= 1),
  isGameOver: false,
  processedCount: 0,
  dailyQuota: 10,
  timeRemaining: 480, // 8 horas en minutos
  salary: 0,
  penalties: 0,
  citations: [],
  gameMode: 'inspection',
  selectedDiscrepancies: [],
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [lastDecisionCorrect, setLastDecisionCorrect] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const [foundDiscrepancies, setFoundDiscrepancies] = useState<Discrepancy[]>([]);
  const [highlightedFields, setHighlightedFields] = useState<string[]>([]);
  const [comparedFields, setComparedFields] = useState<string[]>([]);
  const [verificationMode, setVerificationMode] = useState(false);
  const [selectedFieldsForVerification, setSelectedFieldsForVerification] = useState<Array<{field: string, value: string, documentId: string}>>([]);

  // Timer para el tiempo del día
  useEffect(() => {
    if (gameState.timeRemaining > 0 && !gameState.isGameOver) {
      const timer = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          timeRemaining: Math.max(0, prev.timeRemaining - 1)
        }));
      }, 1000); // Cada segundo real = 1 minuto del juego

      return () => clearInterval(timer);
    }
  }, [gameState.timeRemaining, gameState.isGameOver]);

  // Fin del día cuando se acaba el tiempo
  useEffect(() => {
    if (gameState.timeRemaining === 0 && !gameState.isGameOver) {
      endDay();
    }
  }, [gameState.timeRemaining]);

  const loadNextApplicant = useCallback(() => {
    const newApplicant = generateApplicant(gameState.day);
    
    setFoundDiscrepancies([]);
    setHighlightedFields([]);
    setGameState(prev => ({
      ...prev,
      currentApplicant: newApplicant,
      gameMode: 'inspection',
      selectedDiscrepancies: [],
    }));
    setSelectedDocument(null);
    setShowResult(false);
  }, [gameState.day, gameState.rules]);

  const findDiscrepancy = useCallback((discrepancy: Discrepancy) => {
    setFoundDiscrepancies(prev => {
      if (prev.some(d => d.id === discrepancy.id)) return prev;
      return [...prev, discrepancy];
    });
  }, []);

  const handleFieldClick = useCallback((field: string, value: string, documentId: string) => {
    if (verificationMode) {
      // En modo verificación, seleccionar campos para comparar
      const fieldKey = `${documentId}-${field}`;
      setComparedFields(prev => {
        if (prev.includes(fieldKey)) {
          return prev.filter(f => f !== fieldKey);
        } else {
          return [...prev, fieldKey];
        }
      });
      
      // Agregar campo seleccionado para verificación
      setSelectedFieldsForVerification(prev => {
        const existing = prev.find(f => f.field === field && f.documentId === documentId);
        if (existing) {
          return prev.filter(f => !(f.field === field && f.documentId === documentId));
        } else {
          return [...prev, { field, value, documentId }];
        }
      });
    } else {
      // Modo normal: resaltar campo temporalmente
      setHighlightedFields(prev => [...prev, `${documentId}-${field}`]);
      setTimeout(() => {
        setHighlightedFields(prev => prev.filter(f => f !== `${documentId}-${field}`));
      }, 2000);
    }
  }, [verificationMode]);

  const corroborateDiscrepancies = useCallback(() => {
    if (!gameState.currentApplicant) return;

    const allDocuments = gameState.currentApplicant.documents;
    
    // Verificar campos seleccionados para comparación - más sutil para nombres
    const fieldsToCompare = ['name', 'nationality', 'birthDate', 'gender'];
    
    fieldsToCompare.forEach(fieldType => {
      const selectedFieldsOfType = selectedFieldsForVerification.filter(f => f.field === fieldType);
      
      if (selectedFieldsOfType.length > 1) {
        // Verificar si todos los valores son iguales (más sutil para nombres)
        const values = selectedFieldsOfType.map(f => f.value);
        const uniqueValues = [...new Set(values)];
        
        if (uniqueValues.length > 1) {
          let description = '';
          let isSubtle = false;
          
          switch (fieldType) {
            case 'name':
              // Verificar si es diferencia sutil (orden, espacios, acentos)
              const normalizedValues = values.map(v => 
                v.toLowerCase().replace(/\s+/g, ' ').trim()
                 .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
              );
              const uniqueNormalized = [...new Set(normalizedValues)];
              
              if (uniqueNormalized.length > 1) {
                // Diferencia real en nombres
                description = 'NOMBRES NO COINCIDEN ENTRE DOCUMENTOS';
              } else {
                // Diferencia sutil (orden, espacios, etc.)
                description = 'VARIACIÓN SUTIL EN NOMBRES - VERIFICAR';
                isSubtle = true;
              }
              break;
            case 'nationality':
              description = 'NACIONALIDADES NO COINCIDEN';
              break;
            case 'birthDate':
              description = 'FECHAS DE NACIMIENTO NO COINCIDEN';
              break;
            case 'gender':
              description = 'GÉNEROS NO COINCIDEN';
              break;
          }
          
          const discrepancy: Discrepancy = {
            id: `${fieldType}-mismatch-${Date.now()}`,
            type: 'name_mismatch',
            description,
            documentIds: selectedFieldsOfType.map(f => f.documentId),
            severity: isSubtle ? 'minor' : 'major'
          };
          findDiscrepancy(discrepancy);
        }
      }
    });
    
    // Verificar coherencia nombre-género
    const nameFields = selectedFieldsForVerification.filter(f => f.field === 'name');
    const genderFields = selectedFieldsForVerification.filter(f => f.field === 'gender');
    
    if (nameFields.length > 0 && genderFields.length > 0) {
      nameFields.forEach(nameField => {
        const name = nameField.value.toLowerCase();
        const correspondingGender = genderFields.find(g => g.documentId === nameField.documentId);
        
        if (correspondingGender) {
          const isMaleName = ['ivan', 'boris', 'dmitri', 'pavel', 'sergei', 'viktor', 'alexei'].some(n => name.includes(n));
          const isFemaleName = ['natasha', 'elena', 'katya', 'anya', 'olga', 'svetlana', 'marina'].some(n => name.includes(n));
          
          if ((isMaleName && correspondingGender.value === 'F') || (isFemaleName && correspondingGender.value === 'M')) {
            findDiscrepancy({
              id: `gender-name-mismatch-${Date.now()}`,
              type: 'name_mismatch',
              description: 'GÉNERO NO COINCIDE CON EL NOMBRE',
              documentIds: [nameField.documentId],
              severity: 'major'
            });
          }
        }
      });
    }
    
    // Verificar fechas vencidas
    const expiryFields = selectedFieldsForVerification.filter(f => f.field === 'expiryDate');
    expiryFields.forEach(field => {
      const expiryDate = new Date(field.value);
      const currentDate = new Date();
      if (expiryDate < currentDate) {
        const discrepancy: Discrepancy = {
          id: `expired-${field.documentId}-${Date.now()}`,
          type: 'date_expired',
          description: 'DOCUMENTO VENCIDO',
          documentIds: [field.documentId],
          severity: 'major'
        };
        findDiscrepancy(discrepancy);
      }
    });
    
    // Verificar automáticamente todos los documentos por vencimiento
    allDocuments.forEach(doc => {
      const expiryDate = new Date(doc.data.expiryDate);
      const currentDate = new Date();
      if (expiryDate < currentDate) {
        const discrepancy: Discrepancy = {
          id: `auto-expired-${doc.id}-${Date.now()}`,
          type: 'date_expired',
          description: `DOCUMENTO ${doc.type.toUpperCase()} VENCIDO`,
          documentIds: [doc.id],
          severity: 'major'
        };
        findDiscrepancy(discrepancy);
      }
    });
    
    // Verificar documentos faltantes
    if (gameState.currentApplicant.nationality !== 'Arstotzka') {
      const hasPassport = allDocuments.some(doc => doc.type === 'pasaporte');
      const hasEntryPermit = allDocuments.some(doc => doc.type === 'permiso-entrada');
      
      if (!hasPassport) {
        const discrepancy: Discrepancy = {
          id: `missing-passport-${Date.now()}`,
          type: 'missing_document',
          description: 'FALTA PASAPORTE PARA EXTRANJERO',
          documentIds: [],
          severity: 'major'
        };
        findDiscrepancy(discrepancy);
      }
      
      if (!hasEntryPermit) {
        const discrepancy: Discrepancy = {
          id: `missing-entry-permit-${Date.now()}`,
          type: 'missing_document',
          description: 'FALTA PERMISO DE ENTRADA',
          documentIds: [],
          severity: 'major'
        };
        findDiscrepancy(discrepancy);
      }
      
      // Verificar visa de trabajo
      const entryPermit = allDocuments.find(doc => doc.type === 'permiso-entrada');
      if (entryPermit && entryPermit.data.purpose === 'Trabajo') {
        const hasWorkVisa = allDocuments.some(doc => doc.type === 'visa-trabajo');
        if (!hasWorkVisa) {
          const discrepancy: Discrepancy = {
            id: `missing-work-visa-${Date.now()}`,
            type: 'missing_document',
            description: 'FALTA VISA DE TRABAJO',
            documentIds: [entryPermit.id],
            severity: 'major'
          };
          findDiscrepancy(discrepancy);
        }
      }
    }
    
    // Limpiar campos seleccionados después de corroborar
    setSelectedFieldsForVerification([]);
    setComparedFields([]);
  }, [selectedFieldsForVerification, gameState.currentApplicant, findDiscrepancy]);

  const makeDecision = useCallback((decision: 'aprobar' | 'denegar') => {
    if (!gameState.currentApplicant) return;

    const applicant = gameState.currentApplicant;
    const isCorrect = decision === applicant.expectedDecision;
    
    // Calcular puntuación y penalizaciones
    let scoreChange = 0;
    let penalty = 0;
    let citation: Citation | null = null;
    
    if (isCorrect) {
      scoreChange = 5;
    } else {
      penalty = 5;
      citation = {
        id: `citation-${Date.now()}`,
        day: gameState.day,
        reason: decision === 'aprobar' 
          ? `Aprobó incorrectamente a ${applicant.name}` 
          : `Denegó incorrectamente a ${applicant.name}`,
        penalty,
        applicantName: applicant.name,
      };
    }

    let message = '';
    if (isCorrect) {
      message = decision === 'aprobar' 
        ? 'Decisión correcta. Entrada aprobada.' 
        : `Decisión correcta. Entrada denegada: ${applicant.reason}`;
    } else {
      message = decision === 'aprobar' 
        ? `Error: Debería haber sido denegado. ${applicant.reason}`
        : 'Error: Los documentos eran válidos.';
    }

    setGameState(prev => ({
      ...prev,
      score: prev.score + scoreChange,
      penalties: prev.penalties + penalty,
      processedCount: prev.processedCount + 1,
      citations: citation ? [...prev.citations, citation] : prev.citations,
    }));

    setLastDecisionCorrect(isCorrect);
    setResultMessage(message);
    setShowResult(true);
  }, [gameState]);

  const nextApplicant = useCallback(() => {
    if (gameState.processedCount >= gameState.dailyQuota) {
      endDay();
    } else {
      loadNextApplicant();
    }
  }, [gameState.processedCount, gameState.dailyQuota, loadNextApplicant]);

  const endDay = useCallback(() => {
    const baseSalary = 20;
    const bonusPerCorrect = 2;
    const dailySalary = baseSalary + (gameState.score * bonusPerCorrect) - gameState.penalties;
    
    setGameState(prev => ({
      ...prev,
      day: prev.day + 1,
      salary: prev.salary + Math.max(0, dailySalary),
      processedCount: 0,
      timeRemaining: 480,
      rules: gameRules.filter(rule => rule.dayIntroduced <= prev.day + 1),
      currentApplicant: null,
      score: 0,
      penalties: 0,
    }));
    
    setShowResult(false);
  }, [gameState.score, gameState.penalties]);

  const selectDocument = useCallback((documentId: string) => {
    setSelectedDocument(documentId);
  }, []);

  const clearDiscrepancies = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      selectedDiscrepancies: []
    }));
  }, []);

  const startInterrogation = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameMode: 'interrogation'
    }));
  }, []);

  const askQuestion = useCallback((question: string, expectedAnswer: string) => {
    if (!gameState.currentApplicant) return;
    
    setGameState(prev => ({
      ...prev,
      currentApplicant: prev.currentApplicant ? {
        ...prev.currentApplicant,
        responses: {
          ...prev.currentApplicant.responses,
          [question]: expectedAnswer
        },
        hasBeenQuestioned: true
      } : null
    }));
  }, [gameState.currentApplicant]);

  const endInterrogation = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameMode: 'decision'
    }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
    setSelectedDocument(null);
    setShowResult(false);
    setFoundDiscrepancies([]);
    setHighlightedFields([]);
    setComparedFields([]);
    setVerificationMode(false);
  }, []);

  const toggleVerification = useCallback(() => {
    setVerificationMode(prev => !prev);
    setComparedFields([]);
  }, []);

  return {
    gameState,
    selectedDocument,
    showResult,
    lastDecisionCorrect,
    resultMessage,
    foundDiscrepancies,
    highlightedFields,
    comparedFields,
    verificationMode,
    selectedFieldsForVerification,
    makeDecision,
    nextApplicant,
    selectDocument,
    findDiscrepancy,
    startInterrogation,
    askQuestion,
    endInterrogation,
    resetGame,
    loadNextApplicant,
    handleFieldClick,
    toggleVerification,
    corroborateDiscrepancies,
  };
}