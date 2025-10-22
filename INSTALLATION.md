# 📦 Guide d'Installation Complet

## Prérequis Système

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 16 ou supérieure) - [Télécharger](https://nodejs.org/)
- **npm** (généralement installé avec Node.js)
- **API Laravel** configurée et en cours d'exécution
- **Navigateur web moderne** (Chrome, Firefox, Safari, Edge)

## Vérification des Prérequis

Vérifiez que tout est bien installé :

```bash
node --version  # Devrait afficher v16.x.x ou supérieur
npm --version   # Devrait afficher 8.x.x ou supérieur
```

## Installation Étape par Étape

### 1️⃣ Récupération du Projet

Si vous êtes déjà dans le dossier workspace :

```bash
cd /workspace
```

### 2️⃣ Installation des Dépendances

Installez toutes les dépendances npm :

```bash
npm install
```

Cette commande va installer :
- React 18
- React Router DOM
- Axios
- TypeScript
- Vite
- Et toutes les dépendances de développement

⏱️ **Durée estimée** : 2-5 minutes selon votre connexion internet

### 3️⃣ Configuration de l'Environnement

Créez le fichier de configuration :

```bash
cp .env.example .env
```

Ouvrez le fichier `.env` et configurez l'URL de votre API Laravel :

```env
VITE_API_URL=http://localhost:8000/api
```

> **Note** : Modifiez cette URL si votre API Laravel fonctionne sur un autre port ou domaine.

### 4️⃣ Configuration de l'API Laravel (Côté Backend)

Assurez-vous que votre API Laravel :

1. **Est en cours d'exécution** sur le port 8000 (ou le port configuré)
2. **Accepte les requêtes CORS** depuis `http://localhost:3000`
3. **Expose les routes** `/api/candidates` avec les méthodes CRUD

#### Configuration CORS dans Laravel

Dans votre projet Laravel, installez le package CORS si ce n'est pas déjà fait :

```bash
# Dans votre projet Laravel
composer require fruitcake/laravel-cors
```

Publiez la configuration :

```bash
php artisan vendor:publish --tag="cors"
```

Modifiez `config/cors.php` :

```php
return [
    'paths' => ['api/*'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:3000'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

### 5️⃣ Démarrage de l'Application

#### Terminal 1 - API Laravel

```bash
# Dans votre projet Laravel
php artisan serve
```

L'API devrait être disponible sur `http://localhost:8000`

#### Terminal 2 - Application React

```bash
# Dans le dossier /workspace
npm run dev
```

L'application React sera disponible sur `http://localhost:3000`

### 6️⃣ Vérification de l'Installation

Ouvrez votre navigateur et accédez à :

```
http://localhost:3000
```

Vous devriez voir :
- ✅ La page d'accueil avec le titre "Candidats à l'Élection"
- ✅ Une barre de recherche
- ✅ La liste des candidats (si des données existent dans votre API)

## 🔧 Résolution des Problèmes Courants

### Problème 1 : Port 3000 déjà utilisé

**Solution** : Modifiez le port dans `vite.config.ts` :

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001, // Changez le port
    // ...
  }
})
```

### Problème 2 : Erreur CORS

**Symptôme** : Messages d'erreur dans la console du navigateur concernant CORS

**Solution** :
1. Vérifiez la configuration CORS de Laravel
2. Assurez-vous que `http://localhost:3000` est dans `allowed_origins`
3. Redémarrez le serveur Laravel après modification

### Problème 3 : "Cannot GET /api/candidates"

**Symptôme** : L'application ne charge pas les données

**Solution** :
1. Vérifiez que l'API Laravel est en cours d'exécution
2. Testez l'URL directement : `http://localhost:8000/api/candidates`
3. Vérifiez les routes dans `routes/api.php` de Laravel

### Problème 4 : Erreur "npm install" échoue

**Solution** :
1. Supprimez `node_modules` et `package-lock.json` :
   ```bash
   rm -rf node_modules package-lock.json
   ```
2. Réessayez :
   ```bash
   npm install
   ```

### Problème 5 : TypeScript errors

**Solution** :
```bash
npm run build
```

Si des erreurs TypeScript apparaissent, vérifiez que toutes les dépendances sont bien installées.

## 📊 Test de l'API avec POSTMAN

### Import de la Collection

1. Ouvrez POSTMAN
2. Cliquez sur "Import"
3. Sélectionnez le fichier `POSTMAN_Collection.json`
4. La collection "Election Candidates API" sera importée

### Configuration de l'Environnement

Dans POSTMAN, créez un environnement :
- **Nom** : Election API Local
- **Variable** : `baseUrl`
- **Valeur** : `http://localhost:8000/api`

### Test des Endpoints

1. **Liste des candidats** : GET `/candidates`
2. **Détails candidat** : GET `/candidates/1`
3. **Créer candidat** : POST `/candidates`
4. **Modifier candidat** : PUT `/candidates/1`
5. **Supprimer candidat** : DELETE `/candidates/1`

## 🚀 Commandes Utiles

```bash
# Développement
npm run dev          # Démarrer en mode développement

# Production
npm run build        # Compiler pour la production
npm run preview      # Prévisualiser la version compilée

# Qualité du code
npm run lint         # Vérifier le code avec ESLint

# Nettoyage
rm -rf node_modules  # Supprimer les dépendances
rm -rf dist          # Supprimer les fichiers compilés
```

## 📱 Test sur Différents Appareils

### Desktop
- Chrome : `http://localhost:3000`
- Firefox : `http://localhost:3000`
- Safari : `http://localhost:3000`

### Mobile (sur le même réseau)
1. Trouvez votre IP locale :
   ```bash
   # Linux/Mac
   ifconfig | grep inet
   
   # Windows
   ipconfig
   ```
2. Accédez depuis votre mobile : `http://[VOTRE_IP]:3000`

## ✅ Checklist de Démarrage

- [ ] Node.js installé (v16+)
- [ ] Dépendances installées (`npm install`)
- [ ] Fichier `.env` configuré
- [ ] API Laravel en cours d'exécution
- [ ] CORS configuré dans Laravel
- [ ] Application React démarrée (`npm run dev`)
- [ ] Navigateur ouvert sur `http://localhost:3000`
- [ ] POSTMAN configuré pour tester l'API

## 🆘 Support

Si vous rencontrez des problèmes non listés ici :

1. Vérifiez les logs dans la console du navigateur (F12)
2. Vérifiez les logs du serveur Vite
3. Vérifiez les logs de Laravel
4. Consultez la documentation officielle :
   - [React](https://react.dev/)
   - [Vite](https://vitejs.dev/)
   - [Laravel](https://laravel.com/docs)

---

**Bonne chance avec votre projet ! 🎉**
