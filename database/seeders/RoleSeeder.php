<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // create roles
        $roleAdmin = Role::create(['name' => 'admin']);
        $roleEditor = Role::create(['name' => 'editor']);
        $roleAuthor = Role::create(['name' => 'author']);

        // Create Admin User
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@headlinecore.test',
            'password' => Hash::make('password'),
        ]);
        $admin->assignRole($roleAdmin);

        // Create Editor User
        $editor = User::create([
            'name' => 'Editor User',
            'email' => 'editor@headlinecore.test',
            'password' => Hash::make('password'),
        ]);
        $editor->assignRole($roleEditor);

        // Create Author User
        $author = User::create([
            'name' => 'Author User',
            'email' => 'author@headlinecore.test',
            'password' => Hash::make('password'),
        ]);
        $author->assignRole($roleAuthor);
    }
}
