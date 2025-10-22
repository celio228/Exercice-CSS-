import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { candidateService } from '../services/api';
import { Candidate } from '../types/candidate';

const CandidateDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCandidate();
  }, [id]);

  const fetchCandidate = async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      const data = await candidateService.getCandidateById(parseInt(id));
      setCandidate(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des détails du candidat.');
      console.error('Error fetching candidate:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement des détails...</p>
      </div>
    );
  }

  if (error || !candidate) {
    return (
      <div className="error-container">
        <h2>⚠️ Erreur</h2>
        <p>{error || 'Candidat non trouvé'}</p>
        <button onClick={handleBack} className="retry-button">
          Retour à la liste
        </button>
      </div>
    );
  }

  return (
    <div className="candidate-detail-container">
      <button onClick={handleBack} className="back-button">
        ← Retour à la liste
      </button>

      <div className="candidate-detail">
        <div className="candidate-detail__header">
          <div className="candidate-detail__image">
            <img 
              src={candidate.photo_profil} 
              alt={`${candidate.prenom} ${candidate.nom}`}
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/300x400?text=Photo';
              }}
            />
          </div>
          <div className="candidate-detail__title">
            <h1>{candidate.prenom} {candidate.nom}</h1>
            <p className="candidate-detail__nationality">
              🌍 {candidate.nationalite}
            </p>
          </div>
        </div>

        <div className="candidate-detail__info-grid">
          <div className="info-card">
            <h3>👤 Âge</h3>
            <p>{candidate.age} ans</p>
          </div>
          <div className="info-card">
            <h3>⚖️ Poids</h3>
            <p>{candidate.poids} kg</p>
          </div>
          <div className="info-card">
            <h3>📏 Taille</h3>
            <p>{candidate.taille} cm</p>
          </div>
          <div className="info-card">
            <h3>🌍 Nationalité</h3>
            <p>{candidate.nationalite}</p>
          </div>
        </div>

        <div className="candidate-detail__description">
          <h2>📋 Description</h2>
          <div className="description-short">
            <h3>Résumé</h3>
            <p>{candidate.description_courte}</p>
          </div>
          <div className="description-full">
            <h3>Description complète</h3>
            <p>{candidate.description_complete}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetail;
