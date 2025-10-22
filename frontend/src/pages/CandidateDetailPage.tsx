import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCandidate } from '../services/candidates';
import type { Candidate } from '../types';
import { resolveImageUrl } from '../lib/api';

export function CandidateDetailPage() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getCandidate(String(id));
        setCandidate(data);
      } catch (e: any) {
        setError(e.message ?? 'Failed to load candidate');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!candidate) return <div>Not found</div>;

  return (
    <div className="detail-page">
      <Link to="/candidates">← Back to list</Link>
      <div className="card large">
        {candidate.profileImageUrl && (
          <img
            className="avatar large"
            src={resolveImageUrl(candidate.profileImageUrl)}
            alt={`${candidate.firstName} ${candidate.lastName}`}
          />
        )}
        <h2>
          {candidate.firstName} {candidate.lastName}
        </h2>
        <p className="muted">{candidate.nationality}</p>
        <p>
          Age: {candidate.age} • Height: {candidate.heightCm} cm • Weight: {candidate.weightKg} kg
        </p>
        <p>{candidate.shortBio}</p>
        <article style={{ whiteSpace: 'pre-wrap' }}>{candidate.fullBio}</article>
        <div className="row">
          <Link to={`/candidates/${candidate.id}/edit`} className="btn">Edit</Link>
        </div>
      </div>
    </div>
  );
}
