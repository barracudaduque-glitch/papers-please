import React, { useState } from 'react';
import { Applicant, Discrepancy } from '../types';
import { MessageSquare, ArrowRight, User, Volume2 } from 'lucide-react';

interface InterrogationPanelProps {
  applicant: Applicant;
  selectedDiscrepancies: Discrepancy[];
  onQuestionAsked: (question: string, expectedAnswer: string) => void;
  onEndInterrogation: () => void;
}

const interrogationQuestions = {
  name_mismatch: [
    "¿Cuál es su nombre completo?",
    "¿Por qué los nombres en sus documentos no coinciden?",
    "¿Este es realmente su nombre?",
    "Explique la discrepancia en los nombres",
    "¿Ha cambiado su nombre recientemente?",
    "¿Cuál de estos nombres es el correcto?",
    "¿Por qué hay diferentes nombres en sus documentos?",
    "¿Tiene algún documento que confirme su identidad?",
    "¿Su nombre está escrito correctamente en todos los documentos?",
    "¿Alguien más escribió su nombre en estos documentos?",
    "¿Por qué su nombre aparece diferente aquí?",
    "¿Es este el orden correcto de sus nombres?"
  ],
  birthdate_mismatch: [
    "¿Cuál es su fecha de nacimiento exacta?",
    "¿Por qué las fechas de nacimiento no coinciden?",
    "¿En qué año nació exactamente?",
    "¿Cuál de estas fechas de nacimiento es correcta?",
    "¿Hubo algún error al escribir su fecha de nacimiento?",
    "¿Recuerda el día exacto en que nació?",
    "¿Por qué hay fechas diferentes en sus documentos?",
    "¿Alguien cometió un error al registrar su nacimiento?"
  ],
  nationality_mismatch: [
    "¿Cuál es su nacionalidad real?",
    "¿Por qué sus documentos muestran nacionalidades diferentes?",
    "¿Ha cambiado de nacionalidad recientemente?",
    "¿Dónde nació exactamente?",
    "¿Cuál de estas nacionalidades es la correcta?",
    "¿Tiene doble nacionalidad?",
    "¿Por qué hay confusión sobre su nacionalidad?",
    "¿Sus padres son de países diferentes?"
  ],
  gender_mismatch: [
    "¿Cuál es su género?",
    "¿Por qué hay inconsistencia en el género en sus documentos?",
    "¿Hubo un error al marcar su género?",
    "¿Su nombre coincide con su género?",
    "¿Alguien se equivocó al llenar estos formularios?",
    "¿Por qué dice F en un documento y M en otro?",
    "¿Está seguro de que estos documentos son suyos?",
    "¿Puede explicar esta discrepancia de género?"
  ],
  gender_name_inconsistency: [
    "¿Su nombre es típicamente masculino o femenino?",
    "¿Por qué su nombre no coincide con su género registrado?",
    "¿Es este realmente su nombre?",
    "¿Hubo confusión al registrar su género?",
    "¿Su familia le puso un nombre del género opuesto?",
    "¿Puede explicar por qué su nombre y género no coinciden?",
    "¿Está usando el nombre de otra persona?",
    "¿Hay alguna razón cultural para esta discrepancia?"
  ],
  date_expired: [
    "¿Se da cuenta de que su documento ha vencido?",
    "¿Por qué no renovó su documento a tiempo?",
    "¿Cuándo vence su documento?",
    "¿Tiene un documento válido?",
    "¿Cuándo fue la última vez que revisó sus documentos?",
    "¿Sabía que estaba vencido cuando vino aquí?",
    "¿Puede explicar por qué viaja con documentos vencidos?",
    "¿Tiene algún documento de renovación en proceso?"
  ],
  missing_document: [
    "¿Dónde está su permiso de entrada?",
    "¿Por qué no tiene todos los documentos requeridos?",
    "¿Tiene algún otro documento?",
    "¿Olvidó traer algún documento?",
    "¿Sabía que necesitaba este documento?",
    "¿Dónde están sus otros documentos?",
    "¿Puede explicar por qué le faltan documentos?",
    "¿Alguien le dijo qué documentos necesitaba?"
  ],
  invalid_purpose: [
    "¿Cuál es el propósito de su visita?",
    "¿Por qué viene a Arstotzka?",
    "¿Cuánto tiempo planea quedarse?",
    "Explique su propósito de viaje",
    "¿Qué va a hacer exactamente aquí?",
    "¿Tiene contactos en Arstotzka?",
    "¿Dónde se va a hospedar?",
    "¿Cuándo planea regresar a su país?"
  ],
  invalid_seal: [
    "¿Dónde obtuvo este documento?",
    "¿Este sello es auténtico?",
    "¿Quién le dio este documento?",
    "¿Puede verificar la autenticidad de este sello?",
    "¿En qué oficina le dieron este documento?",
    "¿Recuerda quién firmó este documento?",
    "¿Pagó algo extra por este documento?",
    "¿Este sello se ve diferente a otros que ha visto?",
    "¿Cuándo exactamente obtuvo este documento?"
  ]
};

const responses = {
  calm: [
    "Disculpe, debe ser un error administrativo.",
    "Puedo explicar la situación si me permite.",
    "Entiendo su preocupación, déjeme aclarar esto.",
    "Sí, tiene razón. ¿Qué puedo hacer para solucionarlo?",
    "Comprendo que debe verificar todo cuidadosamente.",
    "Estoy dispuesto a cooperar completamente.",
    "Puede revisar todos mis documentos si es necesario.",
    "Lamento cualquier inconveniente que esto pueda causar.",
    "¿Hay alguna forma de resolver esto rápidamente?",
    "Tengo todos mis documentos en orden, inspector.",
    "Mi fecha de nacimiento es exactamente la que aparece aquí.",
    "Soy ciudadano de este país desde que nací.",
    "Mi nombre siempre se ha escrito así.",
    "Debe haber sido un error del funcionario.",
    "¿Puedo mostrarle algún otro documento?",
    "Entiendo que debe hacer su trabajo correctamente."
  ],
  nervous: [
    "Eh... no estoy seguro... tal vez...",
    "¡Por favor! ¡Necesito entrar! ¡Es muy importante!",
    "Lo siento mucho, fue un error, lo prometo.",
    "¿No puede hacer una excepción? ¡Por favor!",
    "Estoy muy nervioso, disculpe si me confundo.",
    "¡No puedo volver a mi país ahora!",
    "Mi familia me está esperando del otro lado.",
    "¡Juro que no sabía que había un problema!",
    "¿Qué va a pasar conmigo ahora?",
    "Por favor, revise otra vez, debe ser un error.",
    "¡Tengo miedo de lo que pueda pasar!",
    "¡No sé por qué dice eso! ¡Debe estar mal!",
    "¡Mi madre me va a matar si no puedo entrar!",
    "¡Estoy sudando mucho, perdón!",
    "¿Está seguro de que está leyendo bien?",
    "¡No entiendo qué está pasando!",
    "¡Por favor, créame, es la verdad!"
  ],
  angry: [
    "¡Esto es ridículo! ¡Mis documentos están perfectos!",
    "¡No voy a tolerar esta incompetencia!",
    "¡Exijo hablar con su supervisor inmediatamente!",
    "¡Esto es una pérdida de tiempo! ¡Déjeme pasar!",
    "¡Usted no sabe lo que está haciendo!",
    "¡He cruzado esta frontera cientos de veces!",
    "¡Esto es acoso! ¡Voy a reportarlo!",
    "¡Sus regulaciones son absurdas!",
    "¡Estoy perdiendo tiempo valioso por su culpa!",
    "¡No tiene derecho a tratarme así!",
    "¡Esto es discriminación pura!",
    "¡Obviamente usted no puede leer correctamente!",
    "¡Mis documentos son perfectos, el problema es usted!",
    "¡Voy a hacer que lo despidan por esto!",
    "¡¿En serio me está cuestionando a MÍ?!",
    "¡Esto es una vergüenza para su país!",
    "¡No voy a responder más preguntas estúpidas!"
  ],
  suspicious: [
    "No sé de qué me habla.",
    "Todo está en orden, no hay ningún problema.",
    "Debe estar confundido, inspector.",
    "Mis documentos son completamente legítimos.",
    "¿Por qué me hace tantas preguntas?",
    "No tengo nada que ocultar.",
    "Otros inspectores nunca me han detenido.",
    "¿Hay algún problema específico?",
    "No entiendo por qué me interroga tanto.",
    "Mis documentos hablan por sí solos.",
    "¿Está insinuando algo, inspector?",
    "Esa información es... privada.",
    "No recuerdo exactamente esos detalles.",
    "¿Es realmente necesario saber eso?",
    "Prefiero no discutir mi información personal.",
    "¿No debería estar revisando a otras personas?",
    "Mis documentos son todo lo que necesita saber."
  ]
};

export function InterrogationPanel({ 
  applicant, 
  selectedDiscrepancies, 
  onQuestionAsked,
  onEndInterrogation 
}: InterrogationPanelProps) {
  const [selectedQuestion, setSelectedQuestion] = useState<string>('');
  const [currentResponse, setCurrentResponse] = useState<string>('');
  const [isAsking, setIsAsking] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<Array<{question: string, answer: string, timestamp: number}>>([]);

  const getQuestionsForDiscrepancies = () => {
    const questions: string[] = [];
    selectedDiscrepancies.forEach(discrepancy => {
      let questionKey = discrepancy.type as keyof typeof interrogationQuestions;
      
      // Mapear tipos específicos de discrepancias a preguntas apropiadas
      if (discrepancy.description.includes('FECHAS DE NACIMIENTO')) {
        questionKey = 'birthdate_mismatch';
      } else if (discrepancy.description.includes('NACIONALIDADES')) {
        questionKey = 'nationality_mismatch';
      } else if (discrepancy.description.includes('GÉNEROS') || discrepancy.description.includes('GÉNERO')) {
        if (discrepancy.description.includes('NOMBRE')) {
          questionKey = 'gender_name_inconsistency';
        } else {
          questionKey = 'gender_mismatch';
        }
      }
      
      const discrepancyQuestions = interrogationQuestions[questionKey];
      if (discrepancyQuestions) {
        questions.push(...discrepancyQuestions);
      }
    });
    return [...new Set(questions)]; // Remove duplicates
  };

  const handleAskQuestion = () => {
    if (selectedQuestion) {
      setIsAsking(true);
      const moodResponses = responses[applicant.mood];
      const randomResponse = moodResponses[Math.floor(Math.random() * moodResponses.length)];
      
      // Simular tiempo de respuesta
      setTimeout(() => {
        setCurrentResponse(randomResponse);
        setIsAsking(false);
        
        // Agregar al historial
        const newEntry = {
          question: selectedQuestion,
          answer: randomResponse,
          timestamp: Date.now()
        };
        setConversationHistory(prev => [...prev, newEntry]);
        
        onQuestionAsked(selectedQuestion, randomResponse);
        setSelectedQuestion('');
      }, 1500); // 1.5 segundos de "pensamiento"
    }
  };

  const availableQuestions = getQuestionsForDiscrepancies();

  // Mostrar respuesta actual
  React.useEffect(() => {
    if (currentResponse) {
      const timer = setTimeout(() => {
        setCurrentResponse('');
      }, 6000); // La respuesta se muestra por 6 segundos
      
      return () => clearTimeout(timer);
    }
  }, [currentResponse]);

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'calm': return 'text-green-400';
      case 'nervous': return 'text-yellow-400';
      case 'angry': return 'text-red-400';
      case 'suspicious': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'calm': return '😌';
      case 'nervous': return '😰';
      case 'angry': return '😠';
      case 'suspicious': return '🤔';
      default: return '😐';
    }
  };
  return (
    <div className="bg-yellow-900/20 border-2 border-yellow-600 p-4 animate-pulse-subtle">
      <div className="flex items-center space-x-2 text-yellow-400 mb-4">
        <MessageSquare size={20} />
        <h3 className="font-bold text-sm tracking-widest">INTERROGATORIO</h3>
        <div className="flex-1"></div>
        <div className="text-xs bg-yellow-600 px-2 py-1 rounded">
          PREGUNTAS: {conversationHistory.length}
        </div>
      </div>
      
      <div className="mb-4">
        <div className="bg-gray-800 border border-gray-600 p-4 mb-3">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-10 h-10 bg-gray-600 border border-gray-500 overflow-hidden relative">
              <img 
                src={applicant.profileImage} 
                alt={applicant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 text-xs bg-black/70 px-1 rounded-tl">
                {getMoodEmoji(applicant.mood)}
              </div>
            </div>
            <div>
              <p className="text-white text-sm font-bold">{applicant.name}</p>
              <p className={`text-xs ${getMoodColor(applicant.mood)}`}>
                {applicant.mood === 'calm' ? 'CALMADO' : 
                        applicant.mood === 'nervous' ? 'NERVIOSO' :
                        applicant.mood === 'angry' ? 'MOLESTO' : 'SOSPECHOSO'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Estado de interrogatorio */}
      {isAsking && (
        <div className="mb-4 bg-blue-900/30 border border-blue-600 p-3 animate-pulse">
          <div className="flex items-center space-x-2">
            <Volume2 size={16} className="text-blue-400" />
            <p className="text-blue-200 text-sm font-mono italic">
              Haciendo pregunta... {applicant.name} está pensando...
            </p>
          </div>
        </div>
      )}

      {/* Respuesta actual */}
      {currentResponse && (
        <div className="mb-4 bg-gray-700 border border-gray-500 p-4 animate-fade-in">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-8 h-8 bg-gray-500 border border-gray-400 flex items-center justify-center">
              <User size={16} className="text-gray-200" />
            </div>
            <p className="text-white text-sm font-bold">{applicant.name}:</p>
          </div>
          <p className={`text-sm font-mono italic ${getMoodColor(applicant.mood)} bg-gray-800/50 p-2 rounded`}>
            "{currentResponse}"
          </p>
        </div>
      )}

      {availableQuestions.length > 0 && (
        <div className="mb-4">
          <label className="block text-yellow-200 text-xs mb-2 font-mono">
            SELECCIONAR PREGUNTA:
          </label>
          <select
            value={selectedQuestion}
            onChange={(e) => setSelectedQuestion(e.target.value)}
            className="w-full bg-gray-800 border border-gray-600 text-white p-3 text-sm font-mono hover:bg-gray-700 transition-colors"
            disabled={isAsking}
          >
            <option value="">-- SELECCIONAR PREGUNTA --</option>
            {availableQuestions.map((question, index) => (
              <option key={index} value={question}>
                {question}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex space-x-2">
        <button
          onClick={handleAskQuestion}
          disabled={!selectedQuestion || isAsking}
          className="bg-yellow-700 hover:bg-yellow-600 disabled:bg-gray-600 text-white px-6 py-3 text-sm font-mono tracking-wider flex items-center space-x-2 transition-all hover:scale-105 disabled:hover:scale-100"
        >
          <MessageSquare size={14} />
          <span>{isAsking ? 'PREGUNTANDO...' : 'PREGUNTAR'}</span>
        </button>
        
        <button
          onClick={onEndInterrogation}
          disabled={isAsking}
          className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white px-6 py-3 text-sm font-mono tracking-wider flex items-center space-x-2 transition-all hover:scale-105"
        >
          <ArrowRight size={14} />
          <span>TERMINAR</span>
        </button>
      </div>

      {conversationHistory.length > 0 && (
        <div className="mt-6 bg-gray-800/50 border border-gray-600 p-4">
          <h4 className="text-yellow-200 text-xs font-mono mb-2">HISTORIAL DE RESPUESTAS:</h4>
          <div className="space-y-3 max-h-40 overflow-y-auto">
            {conversationHistory.map((entry, index) => (
              <div key={index} className="text-xs border-l-2 border-yellow-600 pl-3">
                <p className="text-gray-300 font-mono mb-1">
                  <span className="text-yellow-400">P{index + 1}:</span> {entry.question}
                </p>
                <p className={`font-mono ml-2 ${getMoodColor(applicant.mood)}`}>
                  <span className="text-gray-400">R:</span> {entry.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}