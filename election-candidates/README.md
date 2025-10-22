# Application de Gestion des Candidats d'Élection

Cette application React TypeScript permet de lister et visualiser les candidats d'une élection avec leurs caractéristiques détaillées.

## Fonctionnalités

- 📋 **Liste des candidats** : Affichage de tous les candidats avec leurs informations principales
- 👤 **Détails des candidats** : Visualisation complète des informations d'un candidat
- 🎨 **Interface moderne** : Design responsive et attrayant
- 🔄 **Intégration API** : Communication avec une API Laravel (avec fallback sur des données de démonstration)

## Caractéristiques des candidats

Chaque candidat possède les informations suivantes :
- Nom et prénom
- Nationalité
- Âge
- Poids (en kg)
- Taille (en cm)
- Description rapide
- Description complète
- Photo de profil

## Installation et utilisation

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation
```bash
cd election-candidates
npm install
```

### Configuration de l'API
L'application est configurée pour communiquer avec une API Laravel. Si l'API n'est pas disponible, l'application utilise des données de démonstration.

Pour configurer l'URL de l'API Laravel, créez un fichier `.env` à la racine du projet :
```
REACT_APP_API_URL=http://localhost:8000/api
```

### Lancement de l'application
```bash
npm start
```

L'application sera accessible à l'adresse `http://localhost:3000`

## Structure du projet

```
src/
├── components/
│   ├── CandidateCard.tsx      # Composant carte candidat
│   ├── CandidateCard.css      # Styles des cartes
│   ├── CandidateList.tsx      # Composant liste des candidats
│   └── CandidateList.css      # Styles de la liste
├── data/
│   └── mockCandidates.ts      # Données de démonstration
├── services/
│   └── api.ts                 # Service API
├── types/
│   └── Candidate.ts           # Types TypeScript
├── App.tsx                    # Composant principal
└── App.css                    # Styles globaux
```

## API Laravel

L'application communique avec une API Laravel qui doit exposer les endpoints suivants :

- `GET /api/candidates` - Récupérer tous les candidats
- `GET /api/candidates/{id}` - Récupérer un candidat par ID
- `POST /api/candidates` - Créer un nouveau candidat
- `PUT /api/candidates/{id}` - Mettre à jour un candidat
- `DELETE /api/candidates/{id}` - Supprimer un candidat

### Structure de réponse attendue

```json
{
  "data": {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Marie",
    "nationalite": "Française",
    "age": 45,
    "poids": 65,
    "taille": 170,
    "descriptionRapide": "Description courte...",
    "descriptionComplete": "Description détaillée...",
    "photoProfil": "url_de_la_photo",
    "created_at": "2024-01-01T00:00:00.000000Z",
    "updated_at": "2024-01-01T00:00:00.000000Z"
  },
  "message": "Candidat récupéré avec succès",
  "success": true
}
```

## Technologies utilisées

- **React 18** avec TypeScript
- **Axios** pour les appels API
- **CSS3** avec animations et design responsive
- **HTML5** sémantique

## Développement

### Scripts disponibles

- `npm start` - Lance le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm test` - Lance les tests
- `npm run eject` - Éjecte la configuration (irréversible)

### Personnalisation

L'application est entièrement personnalisable :
- Styles CSS modifiables dans les fichiers `.css`
- Types TypeScript dans `src/types/`
- Service API dans `src/services/api.ts`
- Données de démonstration dans `src/data/mockCandidates.ts`

## Licence

Ce projet est développé dans le cadre d'une formation de développeur web et web mobile.