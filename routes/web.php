<?php

use App\Http\Controllers\HospitalController;
use App\Http\Controllers\UserManagementController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\VisitaController;
use App\Http\Controllers\VoluntarioController;
use App\Models\Hospital;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $user = auth()->user();
        $permissions = [];
        
        if ($user && $user->role) {
            $userRole = $user->role->nomeRole;
            
            // permissoes baseadas no role
            switch ($userRole) {
                case 'admin':
                case 'diretor':
                    $permissions = [
                        'manage_users' => true,
                        'manage_voluntarios' => true,
                        'manage_hospitais' => true,
                        'manage_visitas' => true,
                        'delete_voluntarios' => true,
                        'delete_hospitais' => true,
                        'create_voluntarios' => true,
                        'create_hospitais' => true,
                        'create_visitas' => true,
                        'view_voluntarios' => true,
                        'view_hospitais' => true,
                        'view_visitas' => true
                    ];
                    break;
                    
                case 'coordenador':
                    $permissions = [
                        'manage_voluntarios' => true,
                        'manage_hospitais' => true,
                        'manage_visitas' => true,
                        'create_voluntarios' => true,
                        'create_hospitais' => true,
                        'create_visitas' => true,
                        'view_voluntarios' => true,
                        'view_hospitais' => true,
                        'view_visitas' => true,
                        'delete_voluntarios' => false,
                        'delete_hospitais' => false,
                        'manage_users' => false
                    ];
                    break;
                    
                case 'voluntario':
                    $permissions = [
                        'create_visitas' => true,
                        'view_visitas' => true,
                        'manage_users' => false,
                        'manage_voluntarios' => false,
                        'manage_hospitais' => false,
                        'manage_visitas' => false,
                        'delete_voluntarios' => false,
                        'delete_hospitais' => false,
                        'create_voluntarios' => false,
                        'create_hospitais' => false,
                        'view_voluntarios' => false,
                        'view_hospitais' => false
                    ];
                    break;
            }
        }
        
        return Inertia::render('dashboard', [
            'permissions' => $permissions,
            'userRole' => $user->role->nomeRole ?? 'sem_role'
        ]);
    })->name('dashboard');
    
    //  ROTAS DE VOLUNTARIOS
    Route::get('/voluntarios', [VoluntarioController::class, 'index'])->middleware('role:view_voluntarios')->name('voluntarios.index');
    Route::post('/voluntarios', [VoluntarioController::class, 'store'])->middleware('role:create_voluntarios')->name('voluntarios.store');
    Route::get('/voluntarios/cadastrar', [VoluntarioController::class,'cadastrar'])->middleware('role:create_voluntarios')->name('voluntarios.cadastrar');
    Route::get('/voluntarios/{voluntario}/editar', [VoluntarioController::class,'edit'])->middleware('role:manage_voluntarios')->name('voluntarios.edit');
    Route::put('/voluntarios/{voluntario}', [VoluntarioController::class,'update'])->middleware('role:manage_voluntarios')->name('voluntarios.update');
    Route::delete('/voluntarios/{voluntario}', [VoluntarioController::class,'destroy'])->middleware('role:delete_voluntarios')->name('voluntarios.destroy');
    
    
    //  ROTAS DE HOSPITAIS
    Route::get('/hospitais', [HospitalController::class, 'index'])->middleware('role:view_hospitais')->name('hospitais.index');
    Route::post('/hospitais', [HospitalController::class, 'store'])->middleware('role:create_hospitais')->name('hospitais.store');
    Route::get('/hospitais/cadastrar', [HospitalController::class,'cadastrar'])->middleware('role:create_hospitais')->name('hospitais.cadastrar');
    Route::get('/hospitais/{hospital}/editar', [HospitalController::class,'edit'])->middleware('role:manage_hospitais')->name('hospitais.edit');
    Route::put('/hospitais/{hospital}', [HospitalController::class,'update'])->middleware('role:manage_hospitais')->name('hospitais.update');
    Route::delete('/hospitais/{hospital}', [HospitalController::class,'destroy'])->middleware('role:delete_hospitais')->name('hospitais.destroy');
    
    // ROTAS DE VISITAS
    Route::get('/visitas', [VisitaController::class, 'index'])->middleware('role:view_visitas')->name('visitas.index');
    Route::post('/visitas', [VisitaController::class, 'store'])->middleware('role:create_visitas')->name('visitas.store');
    Route::get('/visitas/agendar', [VisitaController::class,'agendar'])->middleware('role:create_visitas')->name('visitas.agendar');
    Route::get('/visitas/{visita}/editar', [VisitaController::class,'edit'])->middleware('role:manage_visitas')->name('visitas.edit');
    Route::put('/visitas/{visita}', [VisitaController::class,'update'])->middleware('role:manage_visitas')->name('visitas.update');
    Route::delete('/visitas/{visita}', [VisitaController::class,'destroy'])->middleware('role:manage_visitas')->name('visitas.destroy');
    
    // ROTAS DE GERENCIAMENTO DE USUÁRIOS
    Route::get('/user-management', [UserManagementController::class, 'index'])->middleware('role:manage_users')->name('user-management.index');
    Route::post('/user-management/{user}/update-role', [UserManagementController::class, 'updateRole'])->middleware('role:manage_users')->name('user-management.update-role');
    Route::post('/user-management/{user}/toggle-active', [UserManagementController::class, 'toggleActive'])->middleware('role:manage_users')->name('user-management.toggle-active');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
