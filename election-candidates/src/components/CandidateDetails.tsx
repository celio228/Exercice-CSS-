import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Candidate } from '../types/Candidate';
import { CandidateService } from '../services/api';
import './CandidateDetails.css';

const CandidateDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadCandidate(parseInt(id));
    }
  }, [id]);

  const loadCandidate = async (candidateId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await CandidateService.getCandidateById(candidateId);
      setCandidate(data);
    } catch (err) {
      setError('Erreur lors du chargement des détails du candidat');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (candidate && window.confirm('Êtes-vous sûr de vouloir supprimer ce candidat ?')) {
      try {
        await CandidateService.deleteCandidate(candidate.id);
        navigate('/candidates');
      } catch (err) {
        setError('Erreur lors de la suppression du candidat');
        console.error(err);
      }
    }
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
        <p className="error-message">{error || 'Candidat non trouvé'}</p>
        <div className="error-actions">
          <button onClick={() => navigate('/candidates')} className="back-button">
            Retour à la liste
          </button>
          {candidate && (
            <button onClick={() => loadCandidate(candidate.id)} className="retry-button">
              Réessayer
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="candidate-details-container">
      <div className="breadcrumb">
        <Link to="/candidates" className="breadcrumb-link">
          ← Retour à la liste
        </Link>
      </div>

      <div className="candidate-details-card">
        <div className="candidate-header">
          <div className="candidate-photo-large">
            <img
              src={candidate.photoProfil || '/default-avatar.png'}
              alt={`${candidate.prenom} ${candidate.nom}`}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/default-avatar.png';
              }}
            />
          </div>
          <div className="candidate-basic-info">
            <h1>{candidate.prenom} {candidate.nom}</h1>
            <p className="nationality">{candidate.nationalite}</p>
            <div className="candidate-actions">
              <Link
                to={`/candidates/${candidate.id}/edit`}
                className="edit-button"
              >
                Modifier
              </Link>
              <button
                onClick={handleDelete}
                className="delete-button"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>

        <div className="candidate-content">
          <div className="info-section">
            <h2>Informations personnelles</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Âge</label>
                <span>{candidate.age} ans</span>
              </div>
              <div className="info-item">
                <label>Taille</label>
                <span>{candidate.taille} cm</span>
              </div>
              <div className="info-item">
                <label>Poids</label>
                <span>{candidate.poids} kg</span>
              </div>
              <div className="info-item">
                <label>Nationalité</label>
                <span>{candidate.nationalite}</span>
              </div>
            </div>
          </div>

          <div className="description-section">
            <h2>Description rapide</h2>
            <p className="description-text">{candidate.descriptionRapide}</p>
          </div>

          <div className="description-section">
            <h2>Description complète</h2>
            <p className="description-text">{candidate.descriptionComplete}</p>
          </div>

          {candidate.createdAt && (
            <div className="meta-info">
              <p><strong>Créé le:</strong> {new Date(candidate.createdAt).toLocaleDateString('fr-FR')}</p>
              {candidate.updatedAt && candidate.updatedAt !== candidate.createdAt && (
                <p><strong>Modifié le:</strong> {new Date(candidate.updatedAt).toLocaleDateString('fr-FR')}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDetails;