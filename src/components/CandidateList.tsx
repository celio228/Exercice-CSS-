import React, { useEffect, useState } from 'react';
import { candidateService } from '../services/api';
import { Candidate } from '../types/candidate';
import CandidateCard from './CandidateCard';

const CandidateList: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const data = await candidateService.getAllCandidates();
      setCandidates(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des candidats. Assurez-vous que l\'API Laravel est en cours d\'exécution.');
      console.error('Error fetching candidates:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCandidates = candidates.filter(candidate =>
    `${candidate.prenom} ${candidate.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    candidate.nationalite.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <h2>⚠️ Erreur</h2>
        <p>{error}</p>
        <button onClick={fetchCandidates} className="retry-button">
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="candidate-list-container">
      <header className="candidate-list__header">
        <h1>🗳️ Candidats à l'Élection</h1>
        <p className="subtitle">
          Découvrez les {candidates.length} candidat{candidates.length > 1 ? 's' : ''} en lice
        </p>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Rechercher un candidat par nom ou nationalité..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredCandidates.length === 0 ? (
        <div className="no-results">
          <p>Aucun candidat trouvé pour "{searchTerm}"</p>
        </div>
      ) : (
        <div className="candidates-grid">
          {filteredCandidates.map(candidate => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateList;
