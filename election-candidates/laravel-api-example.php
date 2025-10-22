<?php

/**
 * Exemple de configuration pour l'API Laravel
 * 
 * Ce fichier contient des exemples de routes, contrôleurs et modèles
 * pour l'API Laravel qui doit être implémentée pour faire fonctionner
 * l'application React.
 */

// ========================================
// ROUTES API (routes/api.php)
// ========================================

/*
Route::prefix('candidates')->group(function () {
    Route::get('/', [CandidateController::class, 'index']);
    Route::get('/{id}', [CandidateController::class, 'show']);
    Route::post('/', [CandidateController::class, 'store']);
    Route::put('/{id}', [CandidateController::class, 'update']);
    Route::delete('/{id}', [CandidateController::class, 'destroy']);
    Route::get('/search', [CandidateController::class, 'search']);
});
*/

// ========================================
// MODÈLE CANDIDATE (app/Models/Candidate.php)
// ========================================

/*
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
        'description_rapide',
        'description_complete',
        'photo_profil'
    ];

    protected $casts = [
        'age' => 'integer',
        'poids' => 'decimal:1',
        'taille' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
*/

// ========================================
// CONTRÔLEUR CANDIDATE (app/Http/Controllers/CandidateController.php)
// ========================================

/*
<?php

namespace App\Http\Controllers;

use App\Models\Candidate;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CandidateController extends Controller
{
    public function index(): JsonResponse
    {
        $candidates = Candidate::all();
        
        return response()->json([
            'data' => $candidates,
            'success' => true,
            'message' => 'Candidats récupérés avec succès'
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $candidate = Candidate::find($id);
        
        if (!$candidate) {
            return response()->json([
                'data' => null,
                'success' => false,
                'message' => 'Candidat non trouvé'
            ], 404);
        }
        
        return response()->json([
            'data' => $candidate,
            'success' => true,
            'message' => 'Candidat récupéré avec succès'
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'nationalite' => 'required|string|max:255',
            'age' => 'required|integer|min:18|max:100',
            'poids' => 'required|numeric|min:30|max:200',
            'taille' => 'required|integer|min:100|max:250',
            'description_rapide' => 'required|string|max:200',
            'description_complete' => 'required|string',
            'photo_profil' => 'nullable|url|max:500'
        ]);

        $candidate = Candidate::create($validated);
        
        return response()->json([
            'data' => $candidate,
            'success' => true,
            'message' => 'Candidat créé avec succès'
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $candidate = Candidate::find($id);
        
        if (!$candidate) {
            return response()->json([
                'data' => null,
                'success' => false,
                'message' => 'Candidat non trouvé'
            ], 404);
        }

        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255',
            'prenom' => 'sometimes|string|max:255',
            'nationalite' => 'sometimes|string|max:255',
            'age' => 'sometimes|integer|min:18|max:100',
            'poids' => 'sometimes|numeric|min:30|max:200',
            'taille' => 'sometimes|integer|min:100|max:250',
            'description_rapide' => 'sometimes|string|max:200',
            'description_complete' => 'sometimes|string',
            'photo_profil' => 'nullable|url|max:500'
        ]);

        $candidate->update($validated);
        
        return response()->json([
            'data' => $candidate,
            'success' => true,
            'message' => 'Candidat mis à jour avec succès'
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $candidate = Candidate::find($id);
        
        if (!$candidate) {
            return response()->json([
                'data' => null,
                'success' => false,
                'message' => 'Candidat non trouvé'
            ], 404);
        }

        $candidate->delete();
        
        return response()->json([
            'data' => null,
            'success' => true,
            'message' => 'Candidat supprimé avec succès'
        ]);
    }

    public function search(Request $request): JsonResponse
    {
        $query = $request->get('q');
        
        if (empty($query)) {
            return response()->json([
                'data' => [],
                'success' => true,
                'message' => 'Aucune recherche effectuée'
            ]);
        }

        $candidates = Candidate::where('nom', 'like', "%{$query}%")
            ->orWhere('prenom', 'like', "%{$query}%")
            ->orWhere('nationalite', 'like', "%{$query}%")
            ->orWhere('description_rapide', 'like', "%{$query}%")
            ->orWhere('description_complete', 'like', "%{$query}%")
            ->get();
        
        return response()->json([
            'data' => $candidates,
            'success' => true,
            'message' => 'Recherche effectuée avec succès'
        ]);
    }
}
*/

// ========================================
// MIGRATION (database/migrations/create_candidates_table.php)
// ========================================

/*
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('candidates', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('prenom');
            $table->string('nationalite');
            $table->integer('age');
            $table->decimal('poids', 5, 1);
            $table->integer('taille');
            $table->string('description_rapide', 200);
            $table->text('description_complete');
            $table->string('photo_profil', 500)->nullable();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('candidates');
    }
};
*/

// ========================================
// SEEDER (database/seeders/CandidateSeeder.php)
// ========================================

/*
<?php

namespace Database\Seeders;

use App\Models\Candidate;
use Illuminate\Database\Seeder;

class CandidateSeeder extends Seeder
{
    public function run()
    {
        $candidates = [
            [
                'nom' => 'Dupont',
                'prenom' => 'Jean',
                'nationalite' => 'Française',
                'age' => 45,
                'poids' => 75.0,
                'taille' => 180,
                'description_rapide' => 'Ancien maire expérimenté avec 15 ans d\'expérience en politique locale.',
                'description_complete' => 'Jean Dupont est un homme politique expérimenté qui a servi comme maire de sa ville natale pendant 15 ans. Diplômé en droit public, il a toujours défendu les valeurs de transparence et de proximité avec les citoyens.',
                'photo_profil' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
            ],
            // Ajouter d'autres candidats...
        ];

        foreach ($candidates as $candidate) {
            Candidate::create($candidate);
        }
    }
}
*/

// ========================================
// CONFIGURATION CORS (config/cors.php)
// ========================================

/*
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://localhost:3000', 'http://localhost:3001'],
'allowed_origins_patterns' => [],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,
'supports_credentials' => false,
*/