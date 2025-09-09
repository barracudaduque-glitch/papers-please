import React, { useEffect } from 'react';
import { GameHeader } from './components/GameHeader';
import { InspectionDesk } from './components/InspectionDesk';
import { DecisionPanel } from './components/DecisionPanel';
import { useGameState } from './hooks/useGameState';
import { Play, RotateCcw, Shield } from 'lucide-react';

function App() {
  const {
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
  } = useGameState();

  useEffect(() => {
    // Load the first applicant when the game starts
    if (!gameState.currentApplicant) {
      loadNextApplicant();
    }
  }, [gameState.currentApplicant, loadNextApplicant]);

  if (!gameState.currentApplicant && gameState.processedCount === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center paper-texture">
        <div className="text-center booth-panel p-12 border-2 border-gray-600">
          <div className="flex justify-center mb-6">
            <div className="official-seal w-20 h-20 rounded-full flex items-center justify-center">
              <Shield size={32} className="text-yellow-900" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-green-400 mb-4 tracking-widest typewriter">
            PAPELES, POR FAVOR
          </h1>
          <p className="text-red-400 mb-2 text-lg typewriter tracking-wider">
            GLORIA A ARSTOTZKA
          </p>
          <p className="text-gray-400 mb-8 text-sm typewriter">
            SIMULADOR DE INSPECCIÓN MIGRATORIA
          </p>
          <button
            onClick={loadNextApplicant}
            className="bg-green-700 hover:bg-green-600 text-white px-12 py-6 border-2 border-green-600 flex items-center space-x-3 text-lg font-bold transition-all hover:scale-105 shadow-lg mx-auto typewriter tracking-widest"
          >
            <Play size={24} />
            <span>INICIAR TURNO</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-800 to-gray-900 paper-texture">
      <GameHeader
        score={gameState.score}
        day={gameState.day}
        processedCount={gameState.processedCount}
        dailyQuota={gameState.dailyQuota}
        timeRemaining={gameState.timeRemaining}
        salary={gameState.salary}
        penalties={gameState.penalties}
        currentRules={gameState.rules.map(rule => rule.description)}
      />
      
      <div className="pb-24">
        <InspectionDesk
          applicant={gameState.currentApplicant}
          selectedDocument={selectedDocument}
          foundDiscrepancies={foundDiscrepancies}
          selectedDiscrepancies={gameState.selectedDiscrepancies}
          gameMode={gameState.gameMode}
          highlightedFields={highlightedFields}
          comparedFields={comparedFields}
          verificationMode={verificationMode}
          selectedFieldsForVerification={selectedFieldsForVerification}
          currentRules={gameState.rules.map(rule => rule.description)}
          day={gameState.day}
          onDocumentSelect={selectDocument}
          onFindDiscrepancy={findDiscrepancy}
          onFieldClick={handleFieldClick}
          onStartInterrogation={startInterrogation}
          onQuestionAsked={askQuestion}
          onEndInterrogation={endInterrogation}
          onToggleVerification={toggleVerification}
          onCorroborateDiscrepancies={corroborateDiscrepancies}
        />
      </div>

      {(gameState.gameMode === 'decision' || gameState.gameMode === 'inspection') && (
        <DecisionPanel
          onApprove={() => makeDecision('aprobar')}
          onDeny={() => makeDecision('denegar')}
          onNext={nextApplicant}
          showResult={showResult}
          isCorrect={lastDecisionCorrect}
          message={resultMessage}
        />
      )}

      {/* Reset Button */}
      {gameState.processedCount > 0 && (
        <button
          onClick={resetGame}
          className="fixed top-4 right-4 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 border border-gray-500 flex items-center space-x-2 transition-colors typewriter text-sm"
        >
          <RotateCcw size={16} />
          <span>REINICIAR</span>
        </button>
      )}
    </div>
  );
}

export default App;