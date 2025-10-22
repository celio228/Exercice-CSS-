import React, { useState, useEffect } from 'react';
import { Candidate } from '../types/Candidate';
import { CandidateService } from '../services/candidateService';

interface CandidateListProps {
  onSelectCandidate: (candidate: Candidate) => void;
}

const CandidateList: React.FC<CandidateListProps> = ({ onSelectCandidate }) => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      setLoading(true);
      setError(null);
      const candidatesData = await CandidateService.getAllCandidates();
      setCandidates(candidatesData);
    } catch (err) {
      setError('Erreur lors du chargement des candidats');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCandidateClick = (candidate: Candidate) => {
    onSelectCandidate(candidate);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Chargement des candidats...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h3>❌ Erreur</h3>
          <p>{error}</p>
          <button onClick={loadCandidates} className="retry-button">
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="empty-state">
        <h3>Aucun candidat trouvé</h3>
        <p>Il n'y a actuellement aucun candidat enregistré.</p>
      </div>
    );
  }

  return (
    <div className="candidate-list">
      <div className="list-header">
        <h2>Liste des Candidats ({candidates.length})</h2>
        <button onClick={loadCandidates} className="refresh-button">
          🔄 Actualiser
        </button>
      </div>
      
      <div className="candidates-grid">
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            className="candidate-card"
            onClick={() => handleCandidateClick(candidate)}
          >
            <div className="candidate-photo">
              <img
                src={candidate.photo_profil || '/placeholder-avatar.svg'}
                alt={`${candidate.prenom} ${candidate.nom}`}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/placeholder-avatar.svg';
                }}
              />
            </div>
            
            <div className="candidate-info">
              <h3 className="candidate-name">
                {candidate.prenom} {candidate.nom}
              </h3>
              
              <div className="candidate-details">
                <span className="detail-item">
                  <strong>Nationalité:</strong> {candidate.nationalite}
                </span>
                <span className="detail-item">
                  <strong>Âge:</strong> {candidate.age} ans
                </span>
                <span className="detail-item">
                  <strong>Taille:</strong> {candidate.taille} cm
                </span>
              </div>
              
              <p className="candidate-description">
                {candidate.description_rapide}
              </p>
              
              <div className="card-footer">
                <button className="view-details-btn">
                  Voir les détails →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandidateList;