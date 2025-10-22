import React, { useState } from 'react';
import CandidateList from './components/CandidateList';
import CandidateDetail from './components/CandidateDetail';
import { Candidate } from './types/Candidate';
import './App.css';

type ViewMode = 'list' | 'detail';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('list');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const handleSelectCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedCandidate(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🗳️ Gestion des Candidats d'Élection</h1>
          <p>Application de gestion et consultation des profils de candidats</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {currentView === 'list' && (
            <CandidateList onSelectCandidate={handleSelectCandidate} />
          )}
          
          {currentView === 'detail' && selectedCandidate && (
            <CandidateDetail 
              candidate={selectedCandidate} 
              onBack={handleBackToList} 
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>&copy; 2024 - Application de Gestion des Candidats d'Élection</p>
          <p>Développé avec React TypeScript</p>
        </div>
      </footer>
    </div>
  );
};

export default App;