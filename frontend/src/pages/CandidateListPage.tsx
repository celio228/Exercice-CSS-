import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCandidates, deleteCandidate } from '../services/candidates';
import type { Candidate } from '../types';
import { resolveImageUrl } from '../lib/api';

export function CandidateListPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const items = await listCandidates();
      setCandidates(items);
    } catch (e: any) {
      setError(e.message ?? 'Failed to load candidates');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onDelete(id: number) {
    if (!confirm('Delete this candidate?')) return;
    try {
      await deleteCandidate(id);
      setCandidates((prev) => prev.filter((c) => c.id !== id));
    } catch (e: any) {
      alert(e.message ?? 'Delete failed');
    }
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div className="list-page">
      <div className="actions">
        <Link to="/candidates/new" className="btn">Add Candidate</Link>
      </div>
      {candidates.length === 0 ? (
        <p>No candidates yet.</p>
      ) : (
        <ul className="grid">
          {candidates.map((c) => (
            <li key={c.id} className="card">
              {c.profileImageUrl && (
                <img
                  className="avatar"
                  src={resolveImageUrl(c.profileImageUrl)}
                  alt={`${c.firstName} ${c.lastName}`}
                />
              )}
              <h3>
                <Link to={`/candidates/${c.id}`}>
                  {c.firstName} {c.lastName}
                </Link>
              </h3>
              <p>{c.nationality}</p>
              <p>
                {c.age} yrs • {c.heightCm} cm • {c.weightKg} kg
              </p>
              <p className="muted">{c.shortBio}</p>
              <div className="row">
                <Link to={`/candidates/${c.id}/edit`} className="btn">Edit</Link>
                <button onClick={() => onDelete(c.id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
