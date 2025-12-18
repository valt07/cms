<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function index()
    {
        $articles = \App\Models\Article::where('status', 'published')
            ->with(['user', 'category'])
            ->latest()
            ->get();
            
        return \Inertia\Inertia::render('Welcome', [
            'articles' => $articles,
            'canLogin' => \Illuminate\Support\Facades\Route::has('login'),
            'canRegister' => \Illuminate\Support\Facades\Route::has('register'),
        ]);
    }

    public function show($slug)
    {
        $article = \App\Models\Article::where('slug', $slug)
            ->where('status', 'published')
            ->with(['user', 'category', 'tags'])
            ->firstOrFail();
            
        return \Inertia\Inertia::render('Article/Show', [
            'article' => $article,
        ]);
    }
}
