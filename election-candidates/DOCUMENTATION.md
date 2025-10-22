# Documentation de l'Application de Gestion des Candidats d'Élection

## Vue d'ensemble

Cette application React TypeScript permet de gérer une liste de candidats d'élection avec toutes leurs caractéristiques personnelles. Elle est conçue pour fonctionner avec une API Laravel existante.

## Architecture de l'application

### Structure des dossiers
```
src/
├── components/          # Composants React
│   ├── CandidateList.tsx
│   ├── CandidateList.css
│   ├── CandidateDetails.tsx
│   ├── CandidateDetails.css
│   ├── CandidateForm.tsx
│   └── CandidateForm.css
├── services/           # Services API
│   ├── api.ts
│   └── mockApi.ts
├── types/              # Types TypeScript
│   └── Candidate.ts
├── data/               # Données de démonstration
│   └── mockCandidates.ts
├── App.tsx
├── App.css
└── index.tsx
```

### Composants principaux

#### 1. CandidateList
- **Fonction** : Affiche la liste de tous les candidats
- **Fonctionnalités** :
  - Affichage en grille des candidats
  - Recherche en temps réel
  - Actions : voir détails, modifier, supprimer
  - Bouton d'ajout de nouveau candidat

#### 2. CandidateDetails
- **Fonction** : Affiche les détails complets d'un candidat
- **Fonctionnalités** :
  - Photo de profil en grand format
  - Informations personnelles complètes
  - Descriptions rapide et complète
  - Actions : modifier, supprimer
  - Navigation de retour

#### 3. CandidateForm
- **Fonction** : Formulaire de création/modification
- **Fonctionnalités** :
  - Validation des champs obligatoires
  - Aperçu de la photo de profil
  - Compteur de caractères pour la description rapide
  - Mode création et modification

## Types de données

### Interface Candidate
```typescript
interface Candidate {
  id: number;
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number;        // en kg
  taille: number;       // en cm
  descriptionRapide: string;
  descriptionComplete: string;
  photoProfil: string;  // URL de l'image
  createdAt?: string;
  updatedAt?: string;
}
```

## Services API

### CandidateService
Le service principal qui gère toutes les opérations CRUD :

- `getAllCandidates()` : Récupère tous les candidats
- `getCandidateById(id)` : Récupère un candidat par ID
- `createCandidate(data)` : Crée un nouveau candidat
- `updateCandidate(id, data)` : Met à jour un candidat
- `deleteCandidate(id)` : Supprime un candidat
- `searchCandidates(query)` : Recherche des candidats

### Mode de démonstration
L'application inclut un mode de démonstration avec des données mockées qui s'active automatiquement en développement si aucune URL d'API n'est configurée.

## Configuration

### Variables d'environnement
- `REACT_APP_API_URL` : URL de l'API Laravel (optionnel)

### Installation et démarrage
```bash
# Installation des dépendances
npm install

# Démarrage en mode développement
npm start

# Construction pour la production
npm run build
```

## API Laravel requise

L'application s'attend à une API Laravel avec les endpoints suivants :

### Endpoints requis
- `GET /api/candidates` - Liste des candidats
- `GET /api/candidates/{id}` - Détails d'un candidat
- `POST /api/candidates` - Création d'un candidat
- `PUT /api/candidates/{id}` - Mise à jour d'un candidat
- `DELETE /api/candidates/{id}` - Suppression d'un candidat
- `GET /api/candidates/search?q={query}` - Recherche

### Format de réponse attendu
```json
{
  "data": [...],
  "message": "string",
  "success": true
}
```

## Fonctionnalités de l'interface

### Design responsive
- Adaptation automatique aux différentes tailles d'écran
- Grille flexible pour la liste des candidats
- Navigation mobile-friendly

### Recherche
- Recherche en temps réel dans tous les champs
- Mise à jour automatique des résultats
- Indicateur de chargement

### Validation des formulaires
- Champs obligatoires marqués avec *
- Validation des types de données
- Limite de caractères pour la description rapide
- Validation des URLs d'images

### Gestion des erreurs
- Messages d'erreur explicites
- Gestion des cas d'échec de l'API
- Boutons de retry en cas d'erreur

## Utilisation avec Postman

Pour tester l'API Laravel avec Postman :

1. **GET** `/api/candidates` - Récupérer la liste
2. **POST** `/api/candidates` - Créer un candidat
   ```json
   {
     "nom": "Dupont",
     "prenom": "Jean",
     "nationalite": "Française",
     "age": 45,
     "poids": 75,
     "taille": 180,
     "descriptionRapide": "Description courte",
     "descriptionComplete": "Description détaillée",
     "photoProfil": "https://example.com/photo.jpg"
   }
   ```
3. **PUT** `/api/candidates/{id}` - Modifier un candidat
4. **DELETE** `/api/candidates/{id}` - Supprimer un candidat

## Déploiement

### Build de production
```bash
npm run build
```

### Variables d'environnement pour la production
```bash
REACT_APP_API_URL=https://votre-api.com/api
```

## Maintenance et évolutions

### Ajout de nouvelles fonctionnalités
1. Définir les types TypeScript dans `types/Candidate.ts`
2. Mettre à jour le service API dans `services/api.ts`
3. Créer/modifier les composants React
4. Ajouter les styles CSS correspondants

### Personnalisation du design
- Modifier les fichiers CSS dans `src/components/`
- Ajuster les couleurs et espacements dans `App.css`
- Utiliser les variables CSS pour une cohérence globale

## Support et dépannage

### Problèmes courants
1. **Erreur de connexion API** : Vérifier l'URL dans `.env`
2. **Images ne s'affichent pas** : Vérifier les URLs et la configuration CORS
3. **Erreurs de validation** : Vérifier les types de données envoyés

### Logs de débogage
L'application affiche les erreurs dans la console du navigateur pour faciliter le débogage.