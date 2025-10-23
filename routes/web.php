<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/
use App\Http\Controllers\ProduitController;
use App\Http\Controllers\StockController;
use App\Http\Controllers\FraisController;

// Dans routes/web.php
Route::middleware(['auth'])->group(function () {
    // Routes produits existantes
    Route::get('/produits', [ProduitController::class, 'index'])->name('produits.index');
    Route::post('/produits', [ProduitController::class, 'store'])->name('produits.store');
    Route::put('/produits/{produit}', [ProduitController::class, 'update'])->name('produits.update');
    Route::delete('/produits/{produit}', [ProduitController::class, 'destroy'])->name('produits.destroy');
    Route::get('/produits/{produit}/ticket', [ProduitController::class, 'genererTicket'])
    ->name('produit.ticket');

  // Routes pour la gestion du stock
Route::post('/stock/{produit}/vendre', [StockController::class, 'vendre'])->name('stock.vendre');
Route::post('/stock/{produit}/ajouter', [StockController::class, 'ajouterStock'])->name('stock.ajouter');
Route::post('/stock/{produit}/ajuster', [StockController::class, 'ajusterStock'])->name('stock.ajuster');
Route::post('/stock/{produit}/retour', [StockController::class, 'retourStock'])->name('stock.retour');
Route::get('/stock/{produit}/historique', [StockController::class, 'historique'])->name('stock.historique');
Route::get('/stock/historiques', [StockController::class, 'tousLesHistoriques'])->name('stock.historiques');
});
Route::post('/frais/transport', [FraisController::class, 'storeTransport'])->name('frais.transport.store');
Route::post('/frais/autres', [FraisController::class, 'storeAutres'])->name('frais.autres.store');
Route::get('/frais/historique', [FraisController::class, 'historique'])->name('frais.historique');
Route::delete('/frais/{frais}', [FraisController::class, 'destroy'])->name('frais.destroy');
Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})
    ->name('dashboard');
//    ->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


Route::get('/uikit/button', function () {
    return Inertia::render('main/uikit/button/page');
})->name('button');





require __DIR__.'/auth.php';
