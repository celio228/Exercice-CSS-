import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Candidate, CreateCandidateRequest } from '../types/Candidate';
import { CandidateService } from '../services/api';
import './CandidateForm.css';

const CandidateForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [formData, setFormData] = useState<CreateCandidateRequest>({
    nom: '',
    prenom: '',
    nationalite: '',
    age: 0,
    poids: 0,
    taille: 0,
    descriptionRapide: '',
    descriptionComplete: '',
    photoProfil: ''
  });
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState<boolean>(isEdit);

  useEffect(() => {
    if (isEdit && id) {
      loadCandidate(parseInt(id));
    }
  }, [id, isEdit]);

  const loadCandidate = async (candidateId: number) => {
    try {
      setInitialLoading(true);
      setError(null);
      const candidate = await CandidateService.getCandidateById(candidateId);
      setFormData({
        nom: candidate.nom,
        prenom: candidate.prenom,
        nationalite: candidate.nationalite,
        age: candidate.age,
        poids: candidate.poids,
        taille: candidate.taille,
        descriptionRapide: candidate.descriptionRapide,
        descriptionComplete: candidate.descriptionComplete,
        photoProfil: candidate.photoProfil
      });
    } catch (err) {
      setError('Erreur lors du chargement du candidat');
      console.error(err);
    } finally {
      setInitialLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'poids' || name === 'taille' 
        ? Number(value) || 0 
        : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEdit && id) {
        await CandidateService.updateCandidate(parseInt(id), formData);
      } else {
        await CandidateService.createCandidate(formData);
      }
      navigate('/candidates');
    } catch (err) {
      setError(isEdit ? 'Erreur lors de la mise à jour' : 'Erreur lors de la création');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/candidates');
  };

  if (initialLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement du candidat...</p>
      </div>
    );
  }

  return (
    <div className="candidate-form-container">
      <div className="breadcrumb">
        <Link to="/candidates" className="breadcrumb-link">
          ← Retour à la liste
        </Link>
      </div>

      <div className="form-card">
        <div className="form-header">
          <h1>{isEdit ? 'Modifier le candidat' : 'Nouveau candidat'}</h1>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="candidate-form">
          <div className="form-section">
            <h2>Informations personnelles</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="prenom">Prénom *</label>
                <input
                  type="text"
                  id="prenom"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="nom">Nom *</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nationalite">Nationalité *</label>
                <input
                  type="text"
                  id="nationalite"
                  name="nationalite"
                  value={formData.nationalite}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="age">Âge *</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  min="18"
                  max="100"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="taille">Taille (cm) *</label>
                <input
                  type="number"
                  id="taille"
                  name="taille"
                  value={formData.taille}
                  onChange={handleInputChange}
                  required
                  min="100"
                  max="250"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="poids">Poids (kg) *</label>
                <input
                  type="number"
                  id="poids"
                  name="poids"
                  value={formData.poids}
                  onChange={handleInputChange}
                  required
                  min="30"
                  max="200"
                  step="0.1"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Photo de profil</h2>
            <div className="form-group">
              <label htmlFor="photoProfil">URL de la photo</label>
              <input
                type="url"
                id="photoProfil"
                name="photoProfil"
                value={formData.photoProfil}
                onChange={handleInputChange}
                placeholder="https://example.com/photo.jpg"
                className="form-input"
              />
              {formData.photoProfil && (
                <div className="photo-preview">
                  <img
                    src={formData.photoProfil}
                    alt="Aperçu"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="form-section">
            <h2>Descriptions</h2>
            <div className="form-group">
              <label htmlFor="descriptionRapide">Description rapide *</label>
              <textarea
                id="descriptionRapide"
                name="descriptionRapide"
                value={formData.descriptionRapide}
                onChange={handleInputChange}
                required
                rows={3}
                maxLength={200}
                placeholder="Une brève description du candidat (max 200 caractères)"
                className="form-textarea"
              />
              <div className="character-count">
                {formData.descriptionRapide.length}/200
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="descriptionComplete">Description complète *</label>
              <textarea
                id="descriptionComplete"
                name="descriptionComplete"
                value={formData.descriptionComplete}
                onChange={handleInputChange}
                required
                rows={6}
                placeholder="Description détaillée du candidat, ses expériences, ses objectifs..."
                className="form-textarea"
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="cancel-button"
              disabled={loading}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Enregistrement...' : (isEdit ? 'Mettre à jour' : 'Créer')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CandidateForm;