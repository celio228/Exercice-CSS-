import React from 'react';
import { Candidate } from '../types/Candidate';

interface CandidateDetailProps {
  candidate: Candidate;
  onBack: () => void;
}

const CandidateDetail: React.FC<CandidateDetailProps> = ({ candidate, onBack }) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Non disponible';
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateIMC = (poids: number, taille: number) => {
    const tailleEnMetres = taille / 100;
    const imc = poids / (tailleEnMetres * tailleEnMetres);
    return imc.toFixed(1);
  };

  const getIMCCategory = (imc: number) => {
    if (imc < 18.5) return { category: 'Insuffisance pondérale', color: '#3498db' };
    if (imc < 25) return { category: 'Poids normal', color: '#27ae60' };
    if (imc < 30) return { category: 'Surpoids', color: '#f39c12' };
    return { category: 'Obésité', color: '#e74c3c' };
  };

  const imc = parseFloat(calculateIMC(candidate.poids, candidate.taille));
  const imcInfo = getIMCCategory(imc);

  return (
    <div className="candidate-detail">
      <div className="detail-header">
        <button onClick={onBack} className="back-button">
          ← Retour à la liste
        </button>
        <h1>Profil du candidat</h1>
      </div>

      <div className="detail-content">
        <div className="detail-main">
          <div className="candidate-photo-large">
            <img
              src={candidate.photo_profil || '/placeholder-avatar.svg'}
              alt={`${candidate.prenom} ${candidate.nom}`}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = '/placeholder-avatar.svg';
              }}
            />
          </div>

          <div className="candidate-identity">
            <h2 className="candidate-full-name">
              {candidate.prenom} {candidate.nom}
            </h2>
            <p className="candidate-id">ID: #{candidate.id}</p>
          </div>
        </div>

        <div className="detail-sections">
          {/* Informations personnelles */}
          <section className="info-section">
            <h3>📋 Informations personnelles</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Prénom</label>
                <span>{candidate.prenom}</span>
              </div>
              <div className="info-item">
                <label>Nom</label>
                <span>{candidate.nom}</span>
              </div>
              <div className="info-item">
                <label>Nationalité</label>
                <span>{candidate.nationalite}</span>
              </div>
              <div className="info-item">
                <label>Âge</label>
                <span>{candidate.age} ans</span>
              </div>
            </div>
          </section>

          {/* Caractéristiques physiques */}
          <section className="info-section">
            <h3>📏 Caractéristiques physiques</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Taille</label>
                <span>{candidate.taille} cm</span>
              </div>
              <div className="info-item">
                <label>Poids</label>
                <span>{candidate.poids} kg</span>
              </div>
              <div className="info-item">
                <label>IMC</label>
                <span style={{ color: imcInfo.color }}>
                  {calculateIMC(candidate.poids, candidate.taille)} ({imcInfo.category})
                </span>
              </div>
            </div>
          </section>

          {/* Description rapide */}
          <section className="info-section">
            <h3>💬 Description rapide</h3>
            <div className="description-box">
              <p>{candidate.description_rapide}</p>
            </div>
          </section>

          {/* Description complète */}
          <section className="info-section">
            <h3>📝 Description complète</h3>
            <div className="description-box full-description">
              <p>{candidate.description_complete}</p>
            </div>
          </section>

          {/* Informations système */}
          <section className="info-section">
            <h3>🕒 Informations système</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Date de création</label>
                <span>{formatDate(candidate.created_at)}</span>
              </div>
              <div className="info-item">
                <label>Dernière modification</label>
                <span>{formatDate(candidate.updated_at)}</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="detail-actions">
        <button className="action-button edit-button">
          ✏️ Modifier
        </button>
        <button className="action-button delete-button">
          🗑️ Supprimer
        </button>
        <button onClick={onBack} className="action-button secondary-button">
          ← Retour
        </button>
      </div>
    </div>
  );
};

export default CandidateDetail;