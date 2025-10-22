import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCandidate } from '../api/candidates';
import type { Candidate } from '../types/candidate';

export default function CandidateDetail() {
  const { id } = useParams();
  const numericId = Number(id);

  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!numericId) return;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCandidate(numericId);
        setCandidate(data);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [numericId]);

  if (!numericId) return <div>Identifiant invalide</div>;
  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;
  if (!candidate) return <div>Aucun candidat trouvé.</div>;

  const bmi = candidate.weightKg / Math.pow(candidate.heightCm / 100, 2);

  return (
    <div className="container">
      <p>
        <Link to="/">← Retour à la liste</Link>
      </p>
      <div className="detail">
        <img
          src={candidate.avatarUrl}
          alt={`${candidate.firstName} ${candidate.lastName}`}
          className="avatar-large"
        />
        <div className="content">
          <h1>
            {candidate.firstName} {candidate.lastName}
          </h1>
          <p>
            <strong>Nationalité:</strong> {candidate.nationality}
          </p>
          <p>
            <strong>Âge:</strong> {candidate.age} ans
          </p>
          <p>
            <strong>Poids:</strong> {candidate.weightKg} kg
          </p>
          <p>
            <strong>Taille:</strong> {candidate.heightCm} cm
          </p>
          <p>
            <strong>IMC:</strong> {bmi.toFixed(1)}
          </p>
          <h3>Description</h3>
          <p>{candidate.fullDescription}</p>
        </div>
      </div>
    </div>
  );
}
