import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CandidateList from './components/CandidateList';
import CandidateDetails from './components/CandidateDetails';
import CandidateForm from './components/CandidateForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <h1>Gestion des Candidats d'Élection</h1>
            <p>Application de gestion des candidats avec leurs caractéristiques</p>
          </div>
        </header>
        
        <main className="app-main">
          <div className="container">
            <Routes>
              <Route path="/" element={<Navigate to="/candidates" replace />} />
              <Route path="/candidates" element={<CandidateList />} />
              <Route path="/candidates/new" element={<CandidateForm />} />
              <Route path="/candidates/:id" element={<CandidateDetails />} />
              <Route path="/candidates/:id/edit" element={<CandidateForm />} />
            </Routes>
          </div>
        </main>
        
        <footer className="app-footer">
          <div className="container">
            <p>&copy; 2024 - Application de Gestion des Candidats d'Élection</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;