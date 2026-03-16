import { useState } from 'react';
import { setQuizState, getQuizState } from '../utils/store';
import './GenericRoundView.css';

export default function GenericRoundView({ gameState, isMaster, roundData }) {
  const { currentQuestionId, showAnswer } = gameState;
  const [participantAnswer, setParticipantAnswer] = useState('');

  const handleTriggerQuestion = (qId) => {
    if (!isMaster) return;
    setQuizState({ ...gameState, currentQuestionId: qId, showAnswer: false });
  };

  const handleRevealAnswer = () => {
    if (!isMaster) return;
    setQuizState({ ...gameState, showAnswer: true });
  };

  const handleCloseQuestion = () => {
    if (!isMaster) return;
    setQuizState({ ...gameState, currentQuestionId: null, showAnswer: false });
  };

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

  const activeQ = currentQuestionId ? roundData.questions.find(q => q.id === currentQuestionId) : null;

  if (isMaster && !activeQ) {
    return (
      <div className="generic-round-view glass-panel">
        <h3>Select a question to display:</h3>
        <div className="question-list">
          {roundData.questions.map((q, idx) => (
            <button key={q.id} className="secondary-btn" onClick={() => handleTriggerQuestion(q.id)}>
              Trigger Question {idx + 1}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (activeQ) {
    return (
      <div className="active-question-view glass-panel focus-in">
        <h2 className="round-badge">{roundData.title.split(':')[0]}</h2>
        
        <div className="question-box">
          {activeQ.prompt && <h2 className="prompt-text">{activeQ.prompt}</h2>}
          {activeQ.clues && (
            <ul className="clues-list">
              {activeQ.clues.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          )}
          {activeQ.statement && <h2 className="statement-text">"{activeQ.statement}"</h2>}
          {activeQ.given && <h2 className="given-text">{activeQ.given}</h2>}
          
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
              <button className="secondary-btn" onClick={handleCloseQuestion}>Close Question</button>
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

  return (
    <div className="status glass-panel">
      <p>Waiting for the Quiz Master to start the question...</p>
    </div>
  );
}
