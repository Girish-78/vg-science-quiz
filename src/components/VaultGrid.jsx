import { useState } from 'react';
import { setQuizState, getQuizState } from '../utils/store';
import { quizRounds } from '../data/quizData';
import vaultBack from '../assets/vault_tile_back.png';
import scientistImg from '../assets/scientist_avatar.png';
import './VaultGrid.css';

export default function VaultGrid({ gameState, isMaster }) {
  const roundData = quizRounds.find(r => r.id === 1);
  const { vaultGridLocks, currentQuestionId, showAnswer } = gameState;
  const [participantAnswer, setParticipantAnswer] = useState('');

  const handleParticipantSubmit = (e) => {
    e.preventDefault();
    if (!participantAnswer.trim()) return;
    const teamName = localStorage.getItem('participant_team') || 'Unknown Team';
    const state = getQuizState();
    if (!state.submittedAnswers) state.submittedAnswers = {};
    if (!state.submittedAnswers[currentQuestionId]) state.submittedAnswers[currentQuestionId] = {};
    
    state.submittedAnswers[currentQuestionId][teamName] = participantAnswer;
    setQuizState(state);
    setParticipantAnswer('');
  };

  const handleScoreChange = (team, delta) => {
    const state = getQuizState();
    state.scores[team] = (state.scores[team] || 0) + delta;
    setQuizState(state);
  };

  const submittedForCurrent = gameState.submittedAnswers?.[currentQuestionId] || {};

  const handleTileClick = (q) => {
    if (!isMaster) return;
    if (vaultGridLocks.includes(q.id)) return;
    
    // Master clicks a tile, it sets the current question
    setQuizState({
      ...gameState,
      currentQuestionId: q.id,
      showAnswer: false
    });
  };

  const handleRevealAnswer = () => {
    if (!isMaster) return;
    setQuizState({
      ...gameState,
      showAnswer: true
    });
  };

  const handleCloseQuestion = (qId) => {
    if (!isMaster) return;
    // Lock the tile
    const newLocks = [...vaultGridLocks, qId];
    setQuizState({
      ...gameState,
      vaultGridLocks: newLocks,
      currentQuestionId: null,
      showAnswer: false
    });
  };

  // If a question is currently active, show the question view
  if (currentQuestionId) {
    const activeQ = roundData.questions.find(q => q.id === currentQuestionId);
    return (
      <div className="active-question-view glass-panel focus-in">
        <h2 className="scientist-name">{activeQ.scientistName}</h2>
        <div className="avatar-container">
          <img src={scientistImg} alt="Scientist" className="scientist-avatar portrait-glow" />
        </div>
        <div className="question-box">
          <h3>{activeQ.question}</h3>
        </div>
        
        {showAnswer && (
          <div className="answer-box slide-down">
            <h3>Answer: {activeQ.answer}</h3>
          </div>
        )}

        {isMaster ? (
          <div className="master-controls-wrapper">
            <div className="master-question-controls">
              {!showAnswer && <button className="primary-btn" onClick={handleRevealAnswer}>Reveal Answer</button>}
              <button className="secondary-btn" onClick={() => handleCloseQuestion(activeQ.id)}>Close & Lock Tile</button>
            </div>
            <div className="master-submissions-panel glass-panel">
              <h3>Submitted Answers</h3>
              {Object.keys(submittedForCurrent).length === 0 ? (
                <p>No answers submitted yet.</p>
              ) : (
                <ul className="submissions-list">
                  {Object.entries(submittedForCurrent).map(([team, ans]) => (
                    <li key={team} className="submission-item">
                      <span className="team-name">{team}</span>
                      <span className="team-answer">"{ans}"</span>
                      <div className="score-adjust">
                        <button onClick={() => handleScoreChange(team, 1)}>+1</button>
                        <button onClick={() => handleScoreChange(team, -1)}>-1</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : (
          !showAnswer && (
            <form className="participant-answer-form" onSubmit={handleParticipantSubmit}>
              <input 
                type="text" 
                placeholder="Type your team's answer here..." 
                value={participantAnswer} 
                onChange={(e) => setParticipantAnswer(e.target.value)} 
              />
              <button type="submit" className="primary-btn">Submit Answer</button>
            </form>
          )
        )}
        
        {/* If participant and has submitted an answer, show a confirmation message */}
        {!isMaster && !showAnswer && submittedForCurrent[localStorage.getItem('participant_team')] && (
           <div className="submission-success">Answer submitted successfully! Waiting for Master.</div>
        )}
      </div>
    );
  }

  // Otherwise, show the 3x3 grid
  return (
    <div className="vault-grid">
      {roundData.questions.map((q, index) => {
        const isLocked = vaultGridLocks.includes(q.id);
        const tileClass = `vault-tile ${isLocked ? 'locked' : ''} ${isMaster && !isLocked ? 'clickable' : ''}`;
        
        return (
          <div 
            key={q.id} 
            className={tileClass}
            onClick={() => handleTileClick(q)}
          >
            <div className="tile-inner">
              <div className="tile-front">
                <img src={vaultBack} alt="Vault" />
                <span className="tile-number">{index + 1}</span>
              </div>
              {isLocked && (
                <div className="tile-locked-overlay">
                  <span className="lock-icon">🔒</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
