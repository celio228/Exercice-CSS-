# 🔌 Guide de Configuration de l'API Laravel

Ce document explique comment configurer l'API Laravel pour fonctionner avec l'application React TypeScript de gestion des candidats.

## 📋 Structure de la Base de Données

### Migration : Table `candidates`

Créez une migration dans Laravel :

```bash
php artisan make:migration create_candidates_table
```

Dans le fichier de migration généré :

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('candidates', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('prenom');
            $table->string('nationalite');
            $table->integer('age');
            $table->integer('poids'); // en kg
            $table->integer('taille'); // en cm
            $table->text('description_courte');
            $table->text('description_complete');
            $table->string('photo_profil')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('candidates');
    }
};
```

Exécutez la migration :

```bash
php artisan migrate
```

## 🎯 Modèle Eloquent

Créez le modèle :

```bash
php artisan make:model Candidate
```

Dans `app/Models/Candidate.php` :

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Candidate extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'prenom',
        'nationalite',
        'age',
        'poids',
        'taille',
        'description_courte',
        'description_complete',
        'photo_profil',
    ];

    protected $casts = [
        'age' => 'integer',
        'poids' => 'integer',
        'taille' => 'integer',
    ];
}
```

## 🛣️ Routes API

Dans `routes/api.php` :

```php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CandidateController;

Route::apiResource('candidates', CandidateController::class);
```

## 🎮 Contrôleur

Créez le contrôleur :

```bash
php artisan make:controller CandidateController --api
```

Dans `app/Http/Controllers/CandidateController.php` :

```php
<?php

namespace App\Http\Controllers;

use App\Models\Candidate;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CandidateController extends Controller
{
    /**
     * Liste tous les candidats
     */
    public function index(): JsonResponse
    {
        $candidates = Candidate::all();
        return response()->json($candidates);
    }

    /**
     * Crée un nouveau candidat
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'nationalite' => 'required|string|max:255',
            'age' => 'required|integer|min:18|max:150',
            'poids' => 'required|integer|min:30|max:300',
            'taille' => 'required|integer|min:100|max:250',
            'description_courte' => 'required|string',
            'description_complete' => 'required|string',
            'photo_profil' => 'nullable|string',
        ]);

        $candidate = Candidate::create($validated);
        
        return response()->json($candidate, 201);
    }

    /**
     * Affiche un candidat spécifique
     */
    public function show(Candidate $candidate): JsonResponse
    {
        return response()->json($candidate);
    }

    /**
     * Met à jour un candidat
     */
    public function update(Request $request, Candidate $candidate): JsonResponse
    {
        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255',
            'prenom' => 'sometimes|string|max:255',
            'nationalite' => 'sometimes|string|max:255',
            'age' => 'sometimes|integer|min:18|max:150',
            'poids' => 'sometimes|integer|min:30|max:300',
            'taille' => 'sometimes|integer|min:100|max:250',
            'description_courte' => 'sometimes|string',
            'description_complete' => 'sometimes|string',
            'photo_profil' => 'nullable|string',
        ]);

        $candidate->update($validated);
        
        return response()->json($candidate);
    }

    /**
     * Supprime un candidat
     */
    public function destroy(Candidate $candidate): JsonResponse
    {
        $candidate->delete();
        
        return response()->json(null, 204);
    }
}
```

## 🌐 Configuration CORS

### Méthode 1 : Utiliser le package Laravel CORS

Installez le package :

```bash
composer require fruitcake/laravel-cors
```

Publiez la configuration :

```bash
php artisan vendor:publish --tag="cors"
```

Modifiez `config/cors.php` :

```php
<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    
    'allowed_methods' => ['*'],
    
    'allowed_origins' => [
        'http://localhost:3000',
        'http://localhost:5173',
    ],
    
    'allowed_origins_patterns' => [],
    
    'allowed_headers' => ['*'],
    
    'exposed_headers' => [],
    
    'max_age' => 0,
    
    'supports_credentials' => false,
];
```

### Méthode 2 : Middleware personnalisé

Créez un middleware :

```bash
php artisan make:middleware CorsMiddleware
```

Dans `app/Http/Middleware/CorsMiddleware.php` :

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CorsMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        return $next($request)
            ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
            ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
            ->header('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, X-Requested-With');
    }
}
```

Enregistrez le middleware dans `app/Http/Kernel.php` :

```php
protected $middleware = [
    // ...
    \App\Http\Middleware\CorsMiddleware::class,
];
```

## 🌱 Seeder (Données de Test)

Créez un seeder :

```bash
php artisan make:seeder CandidateSeeder
```

Dans `database/seeders/CandidateSeeder.php` :

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Candidate;

class CandidateSeeder extends Seeder
{
    public function run(): void
    {
        $candidates = [
            [
                'nom' => 'Dupont',
                'prenom' => 'Jean',
                'nationalite' => 'Française',
                'age' => 45,
                'poids' => 75,
                'taille' => 180,
                'description_courte' => 'Candidat avec 20 ans d\'expérience politique, spécialisé dans les politiques économiques.',
                'description_complete' => 'Jean Dupont est un homme politique expérimenté qui a consacré les 20 dernières années à servir la nation. Diplômé de l\'ENA, il a occupé plusieurs postes ministériels et est reconnu pour sa vision économique progressiste. Son programme se concentre sur la réduction du chômage, le soutien aux PME et la transition écologique.',
                'photo_profil' => 'https://randomuser.me/api/portraits/men/32.jpg',
            ],
            [
                'nom' => 'Martin',
                'prenom' => 'Sophie',
                'nationalite' => 'Française',
                'age' => 42,
                'poids' => 65,
                'taille' => 170,
                'description_courte' => 'Engagée pour l\'éducation et la santé, avec 15 ans dans la fonction publique.',
                'description_complete' => 'Sophie Martin est une candidate passionnée par le service public. Diplômée de Sciences Po, elle a consacré les 15 dernières années à améliorer les conditions de vie des citoyens à travers diverses initiatives locales et nationales. Son programme se concentre sur l\'éducation gratuite, l\'accès universel à la santé et le développement durable.',
                'photo_profil' => 'https://randomuser.me/api/portraits/women/44.jpg',
            ],
            [
                'nom' => 'Bernard',
                'prenom' => 'Pierre',
                'nationalite' => 'Française',
                'age' => 52,
                'poids' => 82,
                'taille' => 175,
                'description_courte' => 'Ancien entrepreneur, défenseur de l\'innovation et de la digitalisation.',
                'description_complete' => 'Pierre Bernard a fondé plusieurs startups à succès avant de se lancer en politique. Expert en transformation digitale, il souhaite moderniser l\'administration et favoriser l\'innovation. Son programme met l\'accent sur la simplification administrative, le soutien à l\'entrepreneuriat et l\'éducation numérique.',
                'photo_profil' => 'https://randomuser.me/api/portraits/men/75.jpg',
            ],
            [
                'nom' => 'Dubois',
                'prenom' => 'Marie',
                'nationalite' => 'Française',
                'age' => 38,
                'poids' => 58,
                'taille' => 165,
                'description_courte' => 'Militante écologiste, championne de la transition énergétique.',
                'description_complete' => 'Marie Dubois est une scientifique de formation, titulaire d\'un doctorat en sciences environnementales. Elle a travaillé pour plusieurs ONG internationales avant de se lancer en politique. Son programme ambitieux vise une France neutre en carbone d\'ici 2040, avec un focus sur les énergies renouvelables et l\'agriculture biologique.',
                'photo_profil' => 'https://randomuser.me/api/portraits/women/68.jpg',
            ],
        ];

        foreach ($candidates as $candidate) {
            Candidate::create($candidate);
        }
    }
}
```

Dans `database/seeders/DatabaseSeeder.php` :

```php
public function run(): void
{
    $this->call([
        CandidateSeeder::class,
    ]);
}
```

Exécutez le seeder :

```bash
php artisan db:seed --class=CandidateSeeder
```

## ✅ Vérification de l'API

### Démarrage du serveur

```bash
php artisan serve
```

### Test des endpoints

#### 1. Liste des candidats
```bash
curl http://localhost:8000/api/candidates
```

#### 2. Détails d'un candidat
```bash
curl http://localhost:8000/api/candidates/1
```

#### 3. Créer un candidat
```bash
curl -X POST http://localhost:8000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Test",
    "prenom": "Candidat",
    "nationalite": "Française",
    "age": 40,
    "poids": 70,
    "taille": 175,
    "description_courte": "Description courte",
    "description_complete": "Description complète du candidat",
    "photo_profil": "https://example.com/photo.jpg"
  }'
```

## 🔒 Sécurité (Optionnel)

### Validation des requêtes avec Form Requests

```bash
php artisan make:request StoreCandidateRequest
php artisan make:request UpdateCandidateRequest
```

## 📝 Résumé des Commandes

```bash
# Créer la migration
php artisan make:migration create_candidates_table

# Créer le modèle
php artisan make:model Candidate

# Créer le contrôleur
php artisan make:controller CandidateController --api

# Créer le seeder
php artisan make:seeder CandidateSeeder

# Exécuter les migrations
php artisan migrate

# Insérer les données de test
php artisan db:seed --class=CandidateSeeder

# Démarrer le serveur
php artisan serve
```

## 🎯 Endpoints Disponibles

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/candidates` | Liste tous les candidats |
| GET | `/api/candidates/{id}` | Détails d'un candidat |
| POST | `/api/candidates` | Créer un candidat |
| PUT/PATCH | `/api/candidates/{id}` | Modifier un candidat |
| DELETE | `/api/candidates/{id}` | Supprimer un candidat |

---

**Note** : Ce guide suppose que vous avez déjà un projet Laravel configuré avec une base de données fonctionnelle.
