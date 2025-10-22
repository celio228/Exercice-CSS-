# 🚀 Démarrage Rapide - 5 Minutes

## Pour commencer immédiatement

### ⚡ Installation Express (3 commandes)

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp .env.example .env

# 3. Démarrer l'application
npm run dev
```

🎉 **C'est tout !** L'application sera accessible sur `http://localhost:3000`

---

## ⚠️ Important : API Laravel Requise

Cette application React nécessite une API Laravel fonctionnelle.

### Si vous n'avez pas encore configuré l'API Laravel :

1. Consultez **`GUIDE_API_LARAVEL.md`** pour la configuration complète
2. Ou utilisez ces commandes rapides dans votre projet Laravel :

```bash
# Dans votre projet Laravel
php artisan make:migration create_candidates_table
php artisan make:model Candidate
php artisan make:controller CandidateController --api
php artisan make:seeder CandidateSeeder

# Configurez les fichiers selon GUIDE_API_LARAVEL.md

php artisan migrate
php artisan db:seed --class=CandidateSeeder
php artisan serve
```

---

## 📁 Structure du Projet

```
/workspace/
├── src/
│   ├── components/          # Composants React
│   │   ├── CandidateList.tsx
│   │   ├── CandidateCard.tsx
│   │   └── CandidateDetail.tsx
│   ├── services/
│   │   └── api.ts           # Services API
│   ├── types/
│   │   └── candidate.ts     # Types TypeScript
│   └── App.tsx              # App principale
├── public/                  # Assets statiques
├── README.md               # Documentation complète
├── INSTALLATION.md         # Guide d'installation
└── GUIDE_API_LARAVEL.md    # Guide API Laravel
```

---

## 🧪 Tester l'API avec POSTMAN

1. Ouvrir POSTMAN
2. Importer `POSTMAN_Collection.json`
3. Configurer la variable `baseUrl` : `http://localhost:8000/api`
4. Tester les endpoints

---

## 🎯 Routes de l'Application

| URL | Description |
|-----|-------------|
| `/` | Liste des candidats |
| `/candidate/:id` | Détails d'un candidat |

---

## 🛠️ Commandes Utiles

```bash
npm run dev      # Développement (avec hot reload)
npm run build    # Build production
npm run preview  # Prévisualiser le build
npm run lint     # Vérifier le code
```

---

## ❓ Problèmes Fréquents

### Erreur : "Cannot GET /api/candidates"
👉 L'API Laravel n'est pas démarrée. Exécutez `php artisan serve`

### Erreur CORS
👉 Configurez CORS dans Laravel (voir `GUIDE_API_LARAVEL.md`)

### Port 3000 occupé
👉 Vite utilisera automatiquement le port suivant disponible

---

## 📚 Documentation Complète

Pour plus de détails, consultez :

- 📖 **README.md** - Documentation principale
- 🔧 **INSTALLATION.md** - Installation détaillée
- 🐘 **GUIDE_API_LARAVEL.md** - Configuration API
- 📊 **PROJECT_SUMMARY.md** - Résumé du projet
- ✅ **DEPLOYMENT_CHECKLIST.md** - Checklist de déploiement

---

## ✨ Fonctionnalités

- ✅ Liste des candidats avec recherche
- ✅ Vue détaillée de chaque candidat
- ✅ Design moderne et responsive
- ✅ Animations fluides
- ✅ Gestion d'erreurs élégante

---

## 🎓 Technologies

- React 18 + TypeScript
- Vite (build ultra-rapide)
- React Router (navigation)
- Axios (API calls)
- CSS3 moderne

---

**Développé pour le référentiel [2018] Développeur web et web mobile**

*Pour toute question, consultez la documentation complète dans README.md*
