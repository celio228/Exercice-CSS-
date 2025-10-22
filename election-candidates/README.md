# Application de Gestion des Candidats d'Élection

Cette application React TypeScript permet de gérer une liste de candidats d'élection avec leurs caractéristiques personnelles.

## Fonctionnalités

- **Liste des candidats** : Affichage de tous les candidats avec leurs informations de base
- **Détails d'un candidat** : Vue détaillée d'un candidat spécifique
- **Création de candidat** : Formulaire pour ajouter un nouveau candidat
- **Modification de candidat** : Édition des informations d'un candidat existant
- **Suppression de candidat** : Suppression d'un candidat de la liste
- **Recherche** : Fonction de recherche dans la liste des candidats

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

## Technologies utilisées

- **React 18** avec TypeScript
- **React Router** pour la navigation
- **Axios** pour les appels API
- **CSS3** avec design responsive

## Configuration

1. **Installation des dépendances** :
   ```bash
   npm install
   ```

2. **Configuration de l'API** :
   - Modifiez le fichier `.env` pour pointer vers votre API Laravel
   - Par défaut : `http://localhost:8000/api`

3. **Démarrage de l'application** :
   ```bash
   npm start
   ```

## API Laravel requise

L'application communique avec une API Laravel qui doit exposer les endpoints suivants :

- `GET /api/candidates` - Liste tous les candidats
- `GET /api/candidates/{id}` - Détails d'un candidat
- `POST /api/candidates` - Création d'un candidat
- `PUT /api/candidates/{id}` - Mise à jour d'un candidat
- `DELETE /api/candidates/{id}` - Suppression d'un candidat
- `GET /api/candidates/search?q={query}` - Recherche de candidats

## Structure des données

```typescript
interface Candidate {
  id: number;
  nom: string;
  prenom: string;
  nationalite: string;
  age: number;
  poids: number;
  taille: number;
  descriptionRapide: string;
  descriptionComplete: string;
  photoProfil: string;
  createdAt?: string;
  updatedAt?: string;
}
```

## Utilisation avec Postman

Vous pouvez tester l'API avec Postman en utilisant les endpoints mentionnés ci-dessus. Assurez-vous que votre API Laravel est en cours d'exécution sur le port 8000.

## Déploiement

Pour construire l'application pour la production :

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `build/`.