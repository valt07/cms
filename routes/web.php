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
    
    // Author Routes: Create & Manage Articles
    Route::middleware(['role:author'])->group(function () {
        Route::resource('articles', ArticleController::class);
    });

    // Editor Routes: Review & Publish
    Route::middleware(['role:editor'])->prefix('editorial')->group(function () {
        Route::get('/', [EditorialController::class, 'index'])->name('editorial.index');
        Route::get('/{article}', [EditorialController::class, 'show'])->name('editorial.show');
        Route::patch('/{article}/status', [EditorialController::class, 'updateStatus'])->name('editorial.status');
        Route::post('/{article}/comments', [EditorialController::class, 'storeComment'])->name('editorial.comments.store');
    });

    // Admin Routes: User & Article Management
    Route::middleware(['role:admin'])->prefix('admin')->group(function () {
        Route::get('/users', [App\Http\Controllers\AdminController::class, 'index'])->name('admin.users.index');
        Route::patch('/users/{user}/role', [App\Http\Controllers\AdminController::class, 'updateRole'])->name('admin.users.role');
        
        // Article Management
        Route::get('/articles', [App\Http\Controllers\AdminController::class, 'articles'])->name('admin.articles.index');
        Route::patch('/articles/{article}/unpublish', [App\Http\Controllers\AdminController::class, 'unpublish'])->name('admin.articles.unpublish');
        Route::delete('/articles/{article}', [App\Http\Controllers\AdminController::class, 'destroyArticle'])->name('admin.articles.destroy');
    });
});

require __DIR__.'/auth.php';
