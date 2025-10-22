import React from 'react';
import { Candidate } from '../types/candidate';
import { useNavigate } from 'react-router-dom';

interface CandidateCardProps {
  candidate: Candidate;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/candidate/${candidate.id}`);
  };

  return (
    <div className="candidate-card">
      <div className="candidate-card__image">
        <img 
          src={candidate.photo_profil} 
          alt={`${candidate.prenom} ${candidate.nom}`}
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/200x250?text=Photo';
          }}
        />
      </div>
      <div className="candidate-card__content">
        <h3 className="candidate-card__name">
          {candidate.prenom} {candidate.nom}
        </h3>
        <div className="candidate-card__info">
          <p><strong>Nationalité:</strong> {candidate.nationalite}</p>
          <p><strong>Âge:</strong> {candidate.age} ans</p>
        </div>
        <p className="candidate-card__description">
          {candidate.description_courte}
        </p>
        <button 
          className="candidate-card__button"
          onClick={handleViewDetails}
        >
          Voir les détails
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
