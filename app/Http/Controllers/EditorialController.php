<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EditorialController extends Controller
{
    public function index()
    {
        $articles = \App\Models\Article::where('status', 'submitted')
            ->with(['user', 'category'])
            ->latest()
            ->paginate(10);
            
        return \Inertia\Inertia::render('Editorial/Index', [
            'articles' => $articles
        ]);
    }

    public function show(\App\Models\Article $article)
    {
        $article->load(['user', 'category', 'tags']);
        
        return \Inertia\Inertia::render('Editorial/Review', [
            'article' => $article,
            'comments' => $article->comments()->with('user')->latest()->get()
        ]);
    }

    public function updateStatus(\Illuminate\Http\Request $request, \App\Models\Article $article)
    {
        $request->validate([
            'status' => 'required|in:approved,rejected,published',
        ]);

        $article->update(['status' => $request->status]);

        if ($request->status === 'published') {
            $article->update(['published_at' => now()]);
        }

        return redirect()->route('editorial.index');
    }

    public function storeComment(\Illuminate\Http\Request $request, \App\Models\Article $article)
    {
        $request->validate(['comment' => 'required|string']);

        \App\Models\EditorialComment::create([
            'article_id' => $article->id,
            'user_id' => auth()->id(),
            'comment' => $request->comment,
        ]);

        return back();
    }
}
