import React from 'react';
import { Candidate } from '../types/Candidate';
import './CandidateCard.css';

interface CandidateCardProps {
  candidate: Candidate;
  onSelect: (candidate: Candidate) => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onSelect }) => {
  const handleClick = () => {
    onSelect(candidate);
  };

  return (
    <div className="candidate-card" onClick={handleClick}>
      <div className="candidate-card-photo">
        <img
          src={candidate.photoProfil || '/default-avatar.png'}
          alt={`${candidate.prenom} ${candidate.nom}`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/default-avatar.png';
          }}
        />
      </div>
      <div className="candidate-card-info">
        <h3 className="candidate-name">
          {candidate.prenom} {candidate.nom}
        </h3>
        <p className="candidate-nationality">
          {candidate.nationalite}
        </p>
        <p className="candidate-age">
          {candidate.age} ans
        </p>
        <p className="candidate-description">
          {candidate.descriptionRapide}
        </p>
        <div className="candidate-stats">
          <span className="stat">
            {candidate.poids} kg
          </span>
          <span className="stat">
            {candidate.taille} cm
          </span>
        </div>
      </div>
      <div className="candidate-card-overlay">
        <span className="view-details">Voir les détails</span>
      </div>
    </div>
  );
};

export default CandidateCard;