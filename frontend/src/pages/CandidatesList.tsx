import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCandidates } from '../api/candidates';
import type { Candidate } from '../types/candidate';

export default function CandidatesList() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const response = await listCandidates();
        setCandidates(response.data);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div className="container">
      <h1>Liste des candidats</h1>
      {candidates.length === 0 ? (
        <p>Aucun candidat disponible.</p>
      ) : (
        <ul className="grid">
          {candidates.map((c) => (
            <li key={c.id} className="card">
              <img
                src={c.avatarUrl}
                alt={`${c.firstName} ${c.lastName}`}
                className="avatar"
              />
              <div className="content">
                <h2>
                  <Link to={`/candidates/${c.id}`}>
                    {c.firstName} {c.lastName}
                  </Link>
                </h2>
                <p>
                  <strong>Nationalité:</strong> {c.nationality}
                </p>
                <p>
                  <strong>Âge:</strong> {c.age} ans
                </p>
                <p className="muted">{c.shortDescription}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
