import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createCandidate, getCandidate, updateCandidate } from '../services/candidates';
import type { Candidate } from '../types';

type Mode = 'create' | 'edit';

export function CandidateFormPage({ mode }: { mode: Mode }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    nationality: '',
    age: 0,
    weightKg: 0,
    heightCm: 0,
    shortBio: '',
    fullBio: '',
    profileImageFile: null as File | null,
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === 'edit' && id) {
      (async () => {
        try {
          const c: Candidate = await getCandidate(id);
          setForm({
            firstName: c.firstName,
            lastName: c.lastName,
            nationality: c.nationality,
            age: Number(c.age || 0),
            weightKg: Number(c.weightKg || 0),
            heightCm: Number(c.heightCm || 0),
            shortBio: c.shortBio,
            fullBio: c.fullBio,
            profileImageFile: null,
          });
          setPreviewUrl(c.profileImageUrl ?? null);
        } catch (e: any) {
          setError(e.message ?? 'Failed to load candidate');
        }
      })();
    }
  }, [mode, id]);

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name.match(/age|weightKg|heightCm/) ? Number(value) : value }));
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setForm((f) => ({ ...f, profileImageFile: file }));
    if (file) setPreviewUrl(URL.createObjectURL(file));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (mode === 'create') {
        const saved = await createCandidate(form as any);
        navigate(`/candidates/${saved.id}`);
      } else if (mode === 'edit' && id) {
        const saved = await updateCandidate(id, form as any);
        navigate(`/candidates/${saved.id}`);
      }
    } catch (e: any) {
      setError(e.message ?? 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="form-page">
      <Link to="/candidates">← Back to list</Link>
      <h2>{mode === 'create' ? 'Add Candidate' : 'Edit Candidate'}</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={onSubmit} className="form">
        <div className="grid2">
          <label>
            First name
            <input name="firstName" value={form.firstName} onChange={onChange} required />
          </label>
          <label>
            Last name
            <input name="lastName" value={form.lastName} onChange={onChange} required />
          </label>
        </div>
        <label>
          Nationality
          <input name="nationality" value={form.nationality} onChange={onChange} required />
        </label>
        <div className="grid3">
          <label>
            Age
            <input type="number" name="age" value={form.age} onChange={onChange} min={0} required />
          </label>
          <label>
            Height (cm)
            <input type="number" name="heightCm" value={form.heightCm} onChange={onChange} min={0} required />
          </label>
          <label>
            Weight (kg)
            <input type="number" name="weightKg" value={form.weightKg} onChange={onChange} min={0} required />
          </label>
        </div>
        <label>
          Short bio
          <input name="shortBio" value={form.shortBio} onChange={onChange} required />
        </label>
        <label>
          Full bio
          <textarea name="fullBio" value={form.fullBio} onChange={onChange} rows={6} required />
        </label>
        <label>
          Profile image
          <input type="file" accept="image/*" onChange={onFileChange} />
        </label>
        {previewUrl && (
          <img src={previewUrl} alt="Preview" style={{ width: 160, height: 160, objectFit: 'cover', borderRadius: 8 }} />
        )}

        <div className="row">
          <button className="btn" type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}
