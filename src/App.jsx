import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import MasterDashboard from './components/MasterDashboard';
import ParticipantView from './components/ParticipantView';
import './App.css'; 

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/master" element={<MasterDashboard />} />
          <Route path="/participant" element={<ParticipantView />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
