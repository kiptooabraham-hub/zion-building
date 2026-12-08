<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        /*
        |--------------------------------------------------------------------------
        | Permissions
        |--------------------------------------------------------------------------
        */

        $permissions = [
            'view dashboard',

            'manage settings',
            'manage users',
            'manage services',
            'manage projects',
            'manage gallery',
            'manage hero slides',
            'manage testimonials',
            'manage blog',
            'manage contacts',
            'manage quotes',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        /*
        |--------------------------------------------------------------------------
        | Roles
        |--------------------------------------------------------------------------
        */

        $superAdmin = Role::firstOrCreate([
            'name' => 'Super Admin',
            'guard_name' => 'web',
        ]);

        $admin = Role::firstOrCreate([
            'name' => 'Admin',
            'guard_name' => 'web',
        ]);

        $editor = Role::firstOrCreate([
            'name' => 'Editor',
            'guard_name' => 'web',
        ]);

        /*
        |--------------------------------------------------------------------------
        | Super Admin
        |--------------------------------------------------------------------------
        |
        | Super Admin gets every permission.
        |
        */

        $superAdmin->syncPermissions(
            Permission::where('guard_name', 'web')->get()
        );

        /*
        |--------------------------------------------------------------------------
        | Admin
        |--------------------------------------------------------------------------
        */

        $admin->syncPermissions([
            'view dashboard',
            'manage services',
            'manage projects',
            'manage gallery',
            'manage hero slides',
            'manage testimonials',
            'manage blog',
            'manage contacts',
            'manage quotes',
        ]);

        /*
        |--------------------------------------------------------------------------
        | Editor / Staff
        |--------------------------------------------------------------------------
        */

        $editor->syncPermissions([
            'view dashboard',
            'manage blog',
        ]);
    }
}