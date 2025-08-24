<?php

use App\Http\Controllers\HospitalController;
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
        return Inertia::render('dashboard');
    })->name('dashboard');
    
    //  ROTAS DE VOLUNTARIOS
    Route::get('/voluntarios', [VoluntarioController::class, 'index'])->name('voluntarios.index');
    Route::post('/voluntarios', [VoluntarioController::class, 'store'])->name('voluntarios.store');
    Route::get('/voluntarios/cadastrar', [VoluntarioController::class,'cadastrar'])->name('voluntarios.cadastrar');
    Route::get('/voluntarios/{voluntario}/editar', [VoluntarioController::class,'edit'])->name('voluntarios.edit');
    Route::put('/voluntarios/{voluntario}', [VoluntarioController::class,'update'])->name('voluntarios.update');
    Route::delete('/voluntarios/{voluntario}', [VoluntarioController::class,'destroy'])->name('voluntarios.destroy');
    
    
    //  ROTAS DE HOSPITAIS
    Route::get('/hospitais', [HospitalController::class, 'index'])->name('hospitais.index');
    Route::post('/hospitais', [HospitalController::class, 'store'])->name('hospitais.store');
    Route::get('/hospitais/cadastrar', [HospitalController::class,'cadastrar'])->name('hospitais.cadastrar');
    Route::get('/hospitais/{hospital}/editar', [HospitalController::class,'edit'])->name('hospitais.edit');
    Route::put('/hospitais/{hospital}', [HospitalController::class,'update'])->name('hospitais.update');
    Route::delete('/hospitais/{hospital}', [HospitalController::class,'destroy'])->name('hospitais.destroy');
    
    // ROTAS DE VISITAS
    Route::get('/visitas', [VisitaController::class, 'index'])->name('visitas.index');
    Route::post('/visitas', [VisitaController::class, 'store'])->name('visitas.store');
    Route::get('/visitas/agendar', [VisitaController::class,'agendar'])->name('visitas.agendar');
    Route::get('/visitas/{visita}/editar', [VisitaController::class,'edit'])->name('visitas.edit');
    Route::put('/visitas/{visita}', [VisitaController::class,'update'])->name('visitas.update');
    Route::delete('/visitas/{visita}', [VisitaController::class,'destroy'])->name('visitas.destroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
