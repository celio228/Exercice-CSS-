# 🗳️ Application de Gestion des Candidats à l'Élection

Une application web moderne développée avec React et TypeScript pour gérer et afficher les candidats d'une élection avec toutes leurs caractéristiques.

## 📋 Contexte du Projet

Cette application a été développée dans le cadre du référentiel [2018] Développeur web et web mobile. Elle permet de :

- Lister tous les candidats d'une élection
- Afficher les détails complets de chaque candidat
- Rechercher des candidats par nom ou nationalité
- Interface utilisateur moderne et responsive

## ✨ Fonctionnalités

### Caractéristiques des Candidats

Chaque candidat possède les informations suivantes :
- **Nom et Prénom**
- **Nationalité**
- **Âge**
- **Poids**
- **Taille**
- **Description rapide** (résumé)
- **Description complète** (biographie détaillée)
- **Photo de profil**

### Fonctionnalités de l'Application

- ✅ Liste de tous les candidats avec affichage en grille
- ✅ Recherche en temps réel par nom ou nationalité
- ✅ Vue détaillée de chaque candidat
- ✅ Design moderne et responsive
- ✅ Animations et transitions fluides
- ✅ Gestion d'erreurs élégante
- ✅ États de chargement

## 🛠️ Technologies Utilisées

- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool moderne et rapide
- **React Router** - Navigation
- **Axios** - Requêtes HTTP
- **CSS3** - Styling moderne avec variables CSS

## 📦 Installation

### Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn
- API Laravel en cours d'exécution sur `http://localhost:8000`

### Étapes d'Installation

1. **Cloner le repository ou extraire le projet**

```bash
cd /workspace
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Configurer les variables d'environnement**

Créer un fichier `.env` à la racine du projet :

```bash
cp .env.example .env
```

Modifier le fichier `.env` si nécessaire :

```env
VITE_API_URL=http://localhost:8000/api
```

4. **Démarrer l'application en mode développement**

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 🔧 Scripts Disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm run preview` - Prévisualise la version de production
- `npm run lint` - Vérifie le code avec ESLint

## 🌐 API Laravel

L'application s'attend à ce que l'API Laravel expose les endpoints suivants :

### Endpoints Requis

```
GET    /api/candidates          - Liste tous les candidats
GET    /api/candidates/:id      - Récupère un candidat par ID
POST   /api/candidates          - Crée un nouveau candidat
PUT    /api/candidates/:id      - Met à jour un candidat
DELETE /api/candidates/:id      - Supprime un candidat
```

### Format des Données (Candidat)

```json
{
  "id": 1,
  "nom": "Dupont",
  "prenom": "Jean",
  "nationalite": "Française",
  "age": 45,
  "poids": 75,
  "taille": 180,
  "description_courte": "Un candidat avec 20 ans d'expérience...",
  "description_complete": "Jean Dupont est un candidat expérimenté qui...",
  "photo_profil": "https://example.com/photo.jpg",
  "created_at": "2024-01-01T00:00:00.000000Z",
  "updated_at": "2024-01-01T00:00:00.000000Z"
}
```

## 🧪 Tests avec POSTMAN

Pour tester l'API Laravel, vous pouvez utiliser POSTMAN avec les requêtes suivantes :

### 1. Récupérer tous les candidats

```
GET http://localhost:8000/api/candidates
```

### 2. Récupérer un candidat spécifique

```
GET http://localhost:8000/api/candidates/1
```

### 3. Créer un nouveau candidat

```
POST http://localhost:8000/api/candidates
Content-Type: application/json

{
  "nom": "Martin",
  "prenom": "Sophie",
  "nationalite": "Française",
  "age": 42,
  "poids": 65,
  "taille": 170,
  "description_courte": "Description courte...",
  "description_complete": "Description complète...",
  "photo_profil": "https://example.com/photo.jpg"
}
```

### 4. Mettre à jour un candidat

```
PUT http://localhost:8000/api/candidates/1
Content-Type: application/json

{
  "nom": "Martin",
  "prenom": "Sophie",
  "age": 43
}
```

### 5. Supprimer un candidat

```
DELETE http://localhost:8000/api/candidates/1
```

## 📁 Structure du Projet

```
/workspace/
├── src/
│   ├── components/
│   │   ├── CandidateCard.tsx      # Carte candidat (liste)
│   │   ├── CandidateList.tsx      # Liste des candidats
│   │   └── CandidateDetail.tsx    # Détails d'un candidat
│   ├── services/
│   │   └── api.ts                 # Services API (CRUD)
│   ├── types/
│   │   └── candidate.ts           # Interfaces TypeScript
│   ├── App.tsx                    # Composant principal
│   ├── App.css                    # Styles de l'application
│   ├── main.tsx                   # Point d'entrée
│   └── index.css                  # Styles globaux
├── index.html                     # Template HTML
├── package.json                   # Dépendances
├── tsconfig.json                  # Configuration TypeScript
├── vite.config.ts                 # Configuration Vite
└── README.md                      # Documentation
```

## 🎨 Design & UX

L'application suit les meilleures pratiques UX modernes :

- **Design Responsive** : S'adapte aux mobiles, tablettes et desktop
- **Animations fluides** : Transitions et effets au survol
- **Feedback utilisateur** : États de chargement et gestion d'erreurs
- **Accessibilité** : Structure sémantique HTML
- **Performance** : Optimisé avec Vite et React 18

## 🚀 Déploiement en Production

Pour créer une version de production :

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist/` et peuvent être déployés sur :
- Netlify
- Vercel
- GitHub Pages
- Tout serveur web statique

## 📝 Modalités Pédagogiques Couvertes

✅ Prise en compte des ressources matérielles et financières  
✅ Modélisation du projet  
✅ Préparation de l'environnement de travail  
✅ Choix des outils et technologies adaptés  
✅ Implémentation de l'IHM/GUI  
✅ Services de création, modification, suppression, détails et liste  
✅ Tests avec POSTMAN  
✅ Affichage des listes et détails avec ReactTS  

## 🤝 Contribution

Ce projet est développé dans un cadre pédagogique. Pour toute suggestion ou amélioration, n'hésitez pas à créer une issue ou une pull request.

## 📄 Licence

Ce projet est développé à des fins pédagogiques dans le cadre du référentiel Développeur web et web mobile.

## 👨‍💻 Auteur

Développé dans le cadre de la formation Développeur Web et Web Mobile [2018]

---

**Note** : Assurez-vous que l'API Laravel est bien configurée et en cours d'exécution avant de démarrer cette application React.
