import { useEffect, useState } from 'react';
import { getQuizState, setQuizState, initializeQuizState } from '../utils/store';
import { quizRounds } from '../data/quizData';
import VaultGrid from './VaultGrid';
import GenericRoundView from './GenericRoundView';
import Scoreboard from './Scoreboard';

export default function MasterDashboard() {
  const [gameState, setGameState] = useState(null);

  useEffect(() => {
    let state = getQuizState();
    if (!state) {
      state = initializeQuizState();
    }
    setGameState(state);

    const handleStorageChange = () => {
      setGameState(getQuizState());
    };
    window.addEventListener('local-storage', handleStorageChange);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('local-storage', handleStorageChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  if (!gameState) return <div className="loading">Loading dashboard...</div>;

  const handleNextRound = () => {
    const nextRound = gameState.currentRoundId + 1;
    if (nextRound > quizRounds.length) return;
    setQuizState({ ...gameState, currentRoundId: nextRound, currentQuestionId: null, showAnswer: false });
  };

  const handlePrevRound = () => {
    const prevRound = gameState.currentRoundId - 1;
    if (prevRound < 1) return;
    setQuizState({ ...gameState, currentRoundId: prevRound, currentQuestionId: null, showAnswer: false });
  };

  const activeRound = quizRounds.find(r => r.id === gameState.currentRoundId);

  return (
    <div className="master-dashboard glass-panel">
      <h2>Master Dashboard - {activeRound?.title}</h2>
      
      <div className="controls">
        <button onClick={handlePrevRound} disabled={gameState.currentRoundId === 1}>Previous Round</button>
        <button onClick={handleNextRound} disabled={gameState.currentRoundId === quizRounds.length}>Next Round</button>
      </div>

      <Scoreboard gameState={gameState} />
      
      {gameState.currentRoundId === 1 ? (
        <VaultGrid gameState={gameState} isMaster={true} />
      ) : (
        <GenericRoundView gameState={gameState} isMaster={true} roundData={activeRound} />
      )}
    </div>
  );
}
