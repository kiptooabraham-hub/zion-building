<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    /**
     * List all users.
     */
    public function index(Request $request)
    {
        $query = User::query()->with('roles');

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        |
        | Supports:
        |
        | /api/users?search=john
        |
        | and backward compatibility:
        |
        | /api/users?search[search]=john
        |
        */

        $search = $request->input('search');

        if (is_array($search)) {
            $search = $search['search'] ?? '';
        }

        $search = is_string($search)
            ? trim($search)
            : '';

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query
            ->latest()
            ->paginate(15);

        return response()->json([
            'success' => true,
            'data' => $users,
        ]);
    }


    /**
     * View one user.
     */
    public function show(User $user)
    {
        $user->load('roles');

        return response()->json([
            'success' => true,
            'data' => $user,
        ]);
    }


    /**
     * Create a new user.
     *
     * Allowed roles:
     * - Super Admin
     * - Admin
     * - Editor
     *
     * Only an existing Super Admin can create
     * another Super Admin.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],

            'password' => [
                'required',
                'string',
                'min:8',
                'confirmed',
            ],

            'role' => [
                'required',
                'string',
                Rule::in([
                    'Super Admin',
                    'Admin',
                    'Editor',
                ]),
            ],
        ]);


        /*
        |--------------------------------------------------------------------------
        | Super Admin protection
        |--------------------------------------------------------------------------
        |
        | Only a Super Admin can create another Super Admin.
        |
        */

        if (
            $validated['role'] === 'Super Admin' &&
            !$request->user()->hasRole('Super Admin')
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Only a Super Admin can create another Super Admin.',
            ], 403);
        }


        /*
        |--------------------------------------------------------------------------
        | Create user
        |--------------------------------------------------------------------------
        */

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);


        /*
        |--------------------------------------------------------------------------
        | Assign role
        |--------------------------------------------------------------------------
        */

        $user->assignRole($validated['role']);

        $user->load('roles');


        return response()->json([
            'success' => true,
            'message' => 'User created successfully.',
            'data' => $user,
        ], 201);
    }


    /**
     * Update user.
     *
     * Only a Super Admin can:
     * - modify a Super Admin
     * - assign the Super Admin role
     * - demote another Super Admin
     *
     * The last Super Admin cannot be demoted.
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')
                    ->ignore($user->id),
            ],

            'password' => [
                'nullable',
                'string',
                'min:8',
                'confirmed',
            ],

            'role' => [
                'nullable',
                'string',
                Rule::in([
                    'Super Admin',
                    'Admin',
                    'Editor',
                ]),
            ],
        ]);


        $currentUser = $request->user();

        $currentUserIsSuperAdmin =
            $currentUser->hasRole('Super Admin');

        $targetIsSuperAdmin =
            $user->hasRole('Super Admin');

        $newRole = $validated['role'] ?? null;


        /*
        |--------------------------------------------------------------------------
        | Only Super Admin can assign Super Admin role
        |--------------------------------------------------------------------------
        */

        if (
            $newRole === 'Super Admin' &&
            !$currentUserIsSuperAdmin
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Only a Super Admin can assign the Super Admin role.',
            ], 403);
        }


        /*
        |--------------------------------------------------------------------------
        | Protect existing Super Admin accounts
        |--------------------------------------------------------------------------
        |
        | Admins and Editors cannot modify Super Admin accounts.
        |
        */

        if (
            $targetIsSuperAdmin &&
            !$currentUserIsSuperAdmin
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Only a Super Admin can modify another Super Admin account.',
            ], 403);
        }


        /*
        |--------------------------------------------------------------------------
        | Prevent removing your own Super Admin role
        |--------------------------------------------------------------------------
        */

        if (
            $user->id === $currentUser->id &&
            $targetIsSuperAdmin &&
            $newRole !== null &&
            $newRole !== 'Super Admin'
        ) {
            return response()->json([
                'success' => false,
                'message' => 'You cannot remove the Super Admin role from your own account.',
            ], 422);
        }


        /*
        |--------------------------------------------------------------------------
        | Protect the last Super Admin
        |--------------------------------------------------------------------------
        |
        | The system must always have at least one Super Admin.
        |
        */

        if (
            $targetIsSuperAdmin &&
            $newRole !== null &&
            $newRole !== 'Super Admin'
        ) {
            $superAdminCount =
                User::role('Super Admin')->count();

            if ($superAdminCount <= 1) {
                return response()->json([
                    'success' => false,
                    'message' => 'The last Super Admin cannot be demoted.',
                ], 422);
            }
        }


        /*
        |--------------------------------------------------------------------------
        | Update name and email
        |--------------------------------------------------------------------------
        */

        $user->name = $validated['name'];
        $user->email = $validated['email'];


        /*
        |--------------------------------------------------------------------------
        | Update password
        |--------------------------------------------------------------------------
        */

        if (!empty($validated['password'])) {
            $user->password = Hash::make(
                $validated['password']
            );
        }


        $user->save();


        /*
        |--------------------------------------------------------------------------
        | Update role
        |--------------------------------------------------------------------------
        */

        if ($newRole !== null) {
            $user->syncRoles([
                $newRole,
            ]);
        }


        /*
        |--------------------------------------------------------------------------
        | Return updated user
        |--------------------------------------------------------------------------
        */

        $user->load('roles');

        return response()->json([
            'success' => true,
            'message' => 'User updated successfully.',
            'data' => $user,
        ]);
    }


    /**
     * Delete user.
     *
     * Rules:
     * - A user cannot delete themselves.
     * - Non-Super Admins cannot delete Super Admins.
     * - The last Super Admin cannot be deleted.
     */
    public function destroy(Request $request, User $user)
    {
        $currentUser = $request->user();


        /*
        |--------------------------------------------------------------------------
        | Prevent self deletion
        |--------------------------------------------------------------------------
        */

        if ($currentUser->id === $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'You cannot delete your own account.',
            ], 422);
        }


        /*
        |--------------------------------------------------------------------------
        | Protect Super Admin accounts
        |--------------------------------------------------------------------------
        |
        | Only a Super Admin can delete another Super Admin.
        |
        */

        if (
            $user->hasRole('Super Admin') &&
            !$currentUser->hasRole('Super Admin')
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Only a Super Admin can delete another Super Admin.',
            ], 403);
        }


        /*
        |--------------------------------------------------------------------------
        | Protect the last Super Admin
        |--------------------------------------------------------------------------
        */

        if ($user->hasRole('Super Admin')) {

            $superAdminCount =
                User::role('Super Admin')->count();

            if ($superAdminCount <= 1) {
                return response()->json([
                    'success' => false,
                    'message' => 'The last Super Admin account cannot be deleted.',
                ], 422);
            }
        }


        /*
        |--------------------------------------------------------------------------
        | Delete user
        |--------------------------------------------------------------------------
        */

        $user->delete();


        return response()->json([
            'success' => true,
            'message' => 'User deleted successfully.',
        ]);
    }
}