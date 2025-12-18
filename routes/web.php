<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\EditorialController;
use App\Http\Controllers\PublicController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [PublicController::class, 'index'])->name('home');
Route::get('/read/{slug}', [PublicController::class, 'show'])->name('public.show');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    Route::resource('articles', ArticleController::class);

    Route::middleware(['role:editor|admin'])->prefix('editorial')->group(function () {
        Route::get('/', [EditorialController::class, 'index'])->name('editorial.index');
        Route::get('/{article}', [EditorialController::class, 'show'])->name('editorial.show');
        Route::patch('/{article}/status', [EditorialController::class, 'updateStatus'])->name('editorial.status');
        Route::post('/{article}/comments', [EditorialController::class, 'storeComment'])->name('editorial.comments.store');
    });
});

require __DIR__.'/auth.php';
