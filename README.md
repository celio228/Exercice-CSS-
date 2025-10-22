# 🗳️ Application de Gestion des Candidats d'Élection

Une application React TypeScript moderne pour gérer et consulter les profils des candidats d'une élection.

## 📋 Fonctionnalités

- **Liste des candidats** : Affichage en grille avec informations essentielles
- **Détails complets** : Vue détaillée avec toutes les caractéristiques
- **Interface responsive** : Adaptée à tous les écrans
- **Design moderne** : Interface utilisateur attractive avec animations
- **Intégration API** : Communication avec une API Laravel backend

## 🏗️ Caractéristiques des candidats

Chaque candidat dispose des informations suivantes :
- Nom et prénom
- Nationalité
- Âge
- Poids et taille (avec calcul automatique de l'IMC)
- Description rapide
- Description complète
- Photo de profil
- Dates de création et modification

## 🚀 Installation et démarrage

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn
- API Laravel fonctionnelle

### Installation des dépendances
```bash
npm install
```

### Configuration
1. Copiez le fichier `.env.example` vers `.env` :
```bash
cp .env.example .env
```

2. Modifiez l'URL de votre API Laravel dans le fichier `.env` :
```
REACT_APP_API_URL=http://votre-api-laravel.com/api
```

### Démarrage en mode développement
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

### Build pour la production
```bash
npm run build
```

## 🔌 API Laravel

L'application s'attend à ce que votre API Laravel expose les endpoints suivants :

### Endpoints requis
- `GET /api/candidates` - Liste tous les candidats
- `GET /api/candidates/{id}` - Détails d'un candidat
- `POST /api/candidates` - Créer un nouveau candidat
- `PUT /api/candidates/{id}` - Mettre à jour un candidat
- `DELETE /api/candidates/{id}` - Supprimer un candidat

### Format de réponse attendu

#### Liste des candidats
```json
{
  "data": [
    {
      "id": 1,
      "nom": "Dupont",
      "prenom": "Jean",
      "nationalite": "Française",
      "age": 45,
      "poids": 75,
      "taille": 180,
      "description_rapide": "Candidat expérimenté...",
      "description_complete": "Description détaillée...",
      "photo_profil": "https://example.com/photo.jpg",
      "created_at": "2024-01-01T00:00:00.000000Z",
      "updated_at": "2024-01-01T00:00:00.000000Z"
    }
  ],
  "total": 10,
  "per_page": 15,
  "current_page": 1,
  "last_page": 1
}
```

#### Candidat individuel
```json
{
  "data": {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Jean",
    // ... autres champs
  }
}
```

## 🧪 Tests avec Postman

Vous pouvez tester votre API Laravel avec Postman en utilisant les endpoints mentionnés ci-dessus. Assurez-vous que :

1. Tous les endpoints retournent les bonnes structures de données
2. Les codes de statut HTTP sont corrects (200, 201, 404, etc.)
3. La gestion des erreurs fonctionne correctement

## 🎨 Technologies utilisées

- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool moderne
- **Axios** - Client HTTP
- **CSS3** - Styles avec animations et responsive design

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte aux différentes tailles d'écran :
- Desktop (1200px+)
- Tablette (768px - 1199px)
- Mobile (< 768px)

## 🔧 Structure du projet

```
src/
├── components/          # Composants React
│   ├── CandidateList.tsx
│   └── CandidateDetail.tsx
├── services/           # Services API
│   └── candidateService.ts
├── types/              # Types TypeScript
│   └── Candidate.ts
├── App.tsx            # Composant principal
├── App.css           # Styles principaux
└── main.tsx          # Point d'entrée
```

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité
3. Committez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.