import './Scoreboard.css';

export default function Scoreboard({ gameState }) {
  if (!gameState || !gameState.scores) return null;
  
  // Sort teams by score descending
  const sortedScores = Object.entries(gameState.scores).sort((a,b) => b[1] - a[1]);

  return (
    <div className="scoreboard glass-panel slide-down">
      <h3>Live Leaderboard</h3>
      <div className="scores-grid">
        {sortedScores.map(([team, score]) => (
          <div key={team} className="score-card">
            <span className="score-team-name">{team}</span>
            <span className="team-score">{score} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}
