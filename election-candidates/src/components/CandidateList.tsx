import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Candidate } from '../types/Candidate';
import { CandidateService } from '../services/api';
import './CandidateList.css';

const CandidateList: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await CandidateService.getAllCandidates();
      setCandidates(data);
    } catch (err) {
      setError('Erreur lors du chargement des candidats');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      loadCandidates();
      return;
    }

    try {
      setLoading(true);
      const data = await CandidateService.searchCandidates(query);
      setCandidates(data);
    } catch (err) {
      setError('Erreur lors de la recherche');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce candidat ?')) {
      try {
        await CandidateService.deleteCandidate(id);
        setCandidates(candidates.filter(candidate => candidate.id !== id));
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
        <p>Chargement des candidats...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={loadCandidates} className="retry-button">
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="candidate-list-container">
      <div className="header">
        <h1>Liste des Candidats</h1>
        <div className="actions">
          <div className="search-container">
            <input
              type="text"
              placeholder="Rechercher un candidat..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="search-input"
            />
          </div>
          <Link to="/candidates/new" className="add-button">
            Ajouter un candidat
          </Link>
        </div>
      </div>

      <div className="candidates-grid">
        {candidates.length === 0 ? (
          <div className="no-candidates">
            <p>Aucun candidat trouvé</p>
            <Link to="/candidates/new" className="add-first-button">
              Ajouter le premier candidat
            </Link>
          </div>
        ) : (
          candidates.map((candidate) => (
            <div key={candidate.id} className="candidate-card">
              <div className="candidate-photo">
                <img
                  src={candidate.photoProfil || '/default-avatar.png'}
                  alt={`${candidate.prenom} ${candidate.nom}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/default-avatar.png';
                  }}
                />
              </div>
              <div className="candidate-info">
                <h3>{candidate.prenom} {candidate.nom}</h3>
                <p className="nationality">{candidate.nationalite}</p>
                <p className="age">Âge: {candidate.age} ans</p>
                <p className="physical">
                  {candidate.taille}cm • {candidate.poids}kg
                </p>
                <p className="description">{candidate.descriptionRapide}</p>
              </div>
              <div className="candidate-actions">
                <Link
                  to={`/candidates/${candidate.id}`}
                  className="view-button"
                >
                  Voir détails
                </Link>
                <Link
                  to={`/candidates/${candidate.id}/edit`}
                  className="edit-button"
                >
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(candidate.id)}
                  className="delete-button"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CandidateList;