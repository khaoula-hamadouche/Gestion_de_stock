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
use App\Http\Controllers\UsersController;
use App\Http\Controllers\RoleController;


Route::middleware(['auth'])->group(function () {
Route::get('users', [UsersController::class, 'index'])
    ->name('users');

Route::get('users/create', [UsersController::class, 'create'])
    ->name('users.create')
    ->middleware('permission:adduser');

Route::post('users', [UsersController::class, 'store'])
    ->name('users.store')
     ->middleware('permission:adduser');

Route::get('users/{user}/edit', [UsersController::class, 'edit'])
    ->name('users.edit')
    ->middleware('permission:getuser');

Route::put('users/{user}', [UsersController::class, 'update'])
    ->name('users.update')
    ->middleware('permission:updateuser');

Route::delete('users/{user}', [UsersController::class, 'destroy'])
    ->name('users.destroy')
     ->middleware('permission:deleteuser');});


Route::middleware(['auth'])->group(function () {
    Route::get('/roles', [RoleController::class,'index'])
        ->middleware('permission:getallrole')
        ->name('roles.index');

    Route::get('/roles/create', [RoleController::class,'create'])
        ->middleware('permission:addrole')
        ->name('roles.create');

    Route::post('/roles', [RoleController::class,'store'])
        ->middleware('permission:addrole')
        ->name('roles.store');

    Route::get('/roles/{role}/edit', [RoleController::class,'edit'])
        ->middleware('permission:getrole')
        ->name('roles.edit');

    Route::put('/roles/{role}', [RoleController::class,'update'])
        ->middleware('permission:updaterole')
        ->name('roles.update');

    Route::delete('/roles/{role}', [RoleController::class,'destroy'])
        ->middleware('permission:deleterole')
        ->name('roles.destroy');
});


     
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
use App\Http\Controllers\ColisController;

Route::get('/colis/create', [ColisController::class, 'create'])->name('colis.create');
Route::post('/colis', [ColisController::class, 'store'])->name('colis.store');

Route::get('/uikit/button', function () {
    return Inertia::render('main/uikit/button/page');
})->name('button');





require __DIR__.'/auth.php';
