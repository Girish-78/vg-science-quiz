import { useEffect, useState } from 'react';
import { getQuizState } from '../utils/store';
import { quizRounds } from '../data/quizData';
import VaultGrid from './VaultGrid';
import GenericRoundView from './GenericRoundView';
import Scoreboard from './Scoreboard';

export default function ParticipantView() {
  const [gameState, setGameState] = useState(getQuizState());
  const [teamName, setTeamName] = useState('');

  useEffect(() => {
    const team = localStorage.getItem('participant_team') || 'Unknown Team';
    setTeamName(team);

    const handleStorageChange = () => {
      setGameState(getQuizState());
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage', handleStorageChange);
    };
  }, []);

  if (!gameState) {
    return <div className="loading glass-panel">Waiting for Quiz Master to start...</div>;
  }

  const activeRound = quizRounds.find(r => r.id === gameState.currentRoundId);

  return (
    <div className="participant-view glass-panel">
      <div className="team-header">
        <h2>{teamName}</h2>
      </div>
      
      <div className="round-info">
        <h1>{activeRound?.title}</h1>
        <p>{activeRound?.description}</p>
      </div>
      
      <Scoreboard gameState={gameState} />

      {gameState.currentRoundId === 1 ? (
        <VaultGrid gameState={gameState} isMaster={false} />
      ) : (
        <GenericRoundView gameState={gameState} isMaster={false} roundData={activeRound} />
      )}
    </div>
  );
}
