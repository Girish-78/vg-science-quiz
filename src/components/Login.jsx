import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [role, setRole] = useState('');
  const [teamName, setTeamName] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'master') {
      navigate('/master');
    } else if (role === 'participant') {
      if (!teamName) {
        alert('Please select a team!');
        return;
      }
      localStorage.setItem('participant_team', teamName);
      navigate('/participant');
    }
  };

  return (
    <div className="login-container glass-panel">
      <h1>SCIENCEIQUISITION</h1>
      <p className="subtitle">Welcome to the Ultimate Science Quiz</p>
      
      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label>Select Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="" disabled>Choose your role...</option>
            <option value="master">Quiz Master</option>
            <option value="participant">Participant Team</option>
          </select>
        </div>

        {role === 'participant' && (
          <div className="form-group slide-down">
            <label>Select Team</label>
            <select value={teamName} onChange={(e) => setTeamName(e.target.value)} required>
              <option value="" disabled>Choose your team...</option>
              <option value="Team 1">Team 1</option>
              <option value="Team 2">Team 2</option>
              <option value="Team 3">Team 3</option>
              <option value="Team 4">Team 4</option>
              <option value="Team 5">Team 5</option>
              <option value="Team 6">Team 6</option>
              <option value="Team 7">Team 7</option>
              <option value="Team 8">Team 8</option>
            </select>
          </div>
        )}

        <button type="submit" className="primary-btn pulse-animation">
          Enter Game
        </button>
      </form>
    </div>
  );
}
