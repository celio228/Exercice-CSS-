import React, { useState, useEffect } from 'react';
import { Candidate } from '../types/Candidate';
import { candidateService } from '../services/api';
import CandidateCard from './CandidateCard';
import './CandidateList.css';

const CandidateList: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await candidateService.getAllCandidates();
      setCandidates(data);
    } catch (err) {
      setError('Erreur lors du chargement des candidats');
      console.error('Error loading candidates:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCandidateSelect = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleCloseDetails = () => {
    setSelectedCandidate(null);
  };

  if (loading) {
    return (
      <div className="candidate-list-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Chargement des candidats...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="candidate-list-container">
        <div className="error-message">
          <h3>Erreur</h3>
          <p>{error}</p>
          <button onClick={loadCandidates} className="retry-button">
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="candidate-list-container">
      <header className="candidate-list-header">
        <h1>Liste des Candidats à l'Élection</h1>
        <p className="candidate-count">
          {candidates.length} candidat{candidates.length !== 1 ? 's' : ''} trouvé{candidates.length !== 1 ? 's' : ''}
        </p>
      </header>

      {candidates.length === 0 ? (
        <div className="no-candidates">
          <div className="no-candidates-icon">🗳️</div>
          <h3>Aucun candidat trouvé</h3>
          <p>Il n'y a actuellement aucun candidat enregistré.</p>
        </div>
      ) : (
        <div className="candidates-grid">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              onSelect={handleCandidateSelect}
            />
          ))}
        </div>
      )}

      {selectedCandidate && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={handleCloseDetails}>
              ×
            </button>
            <div className="candidate-details">
              <div className="candidate-photo">
                <img
                  src={selectedCandidate.photoProfil || '/default-avatar.png'}
                  alt={`${selectedCandidate.prenom} ${selectedCandidate.nom}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/default-avatar.png';
                  }}
                />
              </div>
              <div className="candidate-info">
                <h2>{selectedCandidate.prenom} {selectedCandidate.nom}</h2>
                <div className="candidate-details-grid">
                  <div className="detail-item">
                    <span className="label">Nationalité:</span>
                    <span className="value">{selectedCandidate.nationalite}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Âge:</span>
                    <span className="value">{selectedCandidate.age} ans</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Poids:</span>
                    <span className="value">{selectedCandidate.poids} kg</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Taille:</span>
                    <span className="value">{selectedCandidate.taille} cm</span>
                  </div>
                </div>
                <div className="candidate-descriptions">
                  <div className="description-section">
                    <h3>Description rapide</h3>
                    <p>{selectedCandidate.descriptionRapide}</p>
                  </div>
                  <div className="description-section">
                    <h3>Description complète</h3>
                    <p>{selectedCandidate.descriptionComplete}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidateList;