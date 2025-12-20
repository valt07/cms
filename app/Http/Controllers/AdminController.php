<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        $users = User::with('roles')->paginate(10);
        $roles = Role::all();

        return Inertia::render('Admin/Users', [
            'users' => $users,
            'roles' => $roles,
        ]);
    }

    public function updateRole(Request $request, User $user)
    {
        $request->validate([
            'role' => 'required|exists:roles,name',
        ]);

        $user->syncRoles([$request->role]);

        return back()->with('message', 'User role updated successfully.');
    }

    public function articles()
    {
        $articles = \App\Models\Article::where('status', 'published')
            ->with('user')
            ->latest('published_at')
            ->paginate(10);

        return Inertia::render('Admin/Articles', [
            'articles' => $articles,
        ]);
    }

    public function unpublish(\App\Models\Article $article)
    {
        $article->update([
            'status' => 'submitted',
            'published_at' => null,
        ]);

        return back()->with('message', 'Article unpublished.');
    }

    public function destroyArticle(\App\Models\Article $article)
    {
        $article->delete();
        return back()->with('message', 'Article deleted permanently.');
    }
}
