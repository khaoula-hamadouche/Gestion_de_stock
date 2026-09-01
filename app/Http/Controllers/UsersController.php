<?php

namespace App\Http\Controllers;
use Symfony\Component\Mailer\Transport;
use Symfony\Component\Mailer\Mailer as SymfonyMailer;
use Symfony\Component\Mime\Email;
use Illuminate\Support\Facades\Password;
use App\Http\Requests\UserDeleteRequest;
use App\Http\Requests\UserStoreRequest;
use App\Http\Requests\UserUpdateRequest;
use App\Http\Resources\UserCollection;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Http\Request;
use LdapRecord\Models\ActiveDirectory\User as LdapUser;

use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class UsersController extends Controller
{
  public function index(Request $request): Response
{
    $search = $request->input('search', '');
    $perPage = $request->input('per_page', 10);
    
    $users = User::query()
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                  ->orWhere('last_name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        })
        ->with('roles')
        ->orderBy('first_name')
        ->paginate($perPage);

    return Inertia::render('Users/Index', [
        'permissions' => auth()->user()->getAllPermissions()->pluck('name'),
        'users' => $users,
        'search' => $search,
    ]);
}
public function create(): Response
{
    $roles = \Spatie\Permission\Models\Role::all(['id', 'name']);

    return Inertia::render('Users/Create', [
         'permissions' => auth()->user()->getAllPermissions()->pluck('name'),
        'roles' => $roles->map(fn($role) => [
            'value' => $role->name, // ou $role->id si tu veux utiliser l'id
            'label' => ucfirst($role->name),
        ]),
    ]);
}
public function store(UserStoreRequest $request): RedirectResponse
{
    $data = $request->validated();

    // Nettoyer le prénom et le nom pour créer le samaccountname
    $firstName = strtolower(trim($data['first_name']));
    $lastName  = strtolower(trim($data['last_name']));
    $firstName = preg_replace('/[^a-z0-9]/', '', $firstName);
    $lastName  = preg_replace('/[^a-z0-9]/', '', $lastName);

    $email = strtolower(trim($data['email']));

  

    // Extraire les rôles puis les retirer des données
    $roles = $data['role'] ?? [];
    unset($data['role']);

   
    // Assigner les rôles
    if (!empty($roles)) {
        $user->assignRole($roles);
    } else {
        $user->assignRole('user'); // rôle par défaut
    }
    


    
    return Redirect::route('users')->with('success', 'User created.');
}

public function update(Request $request, User $user)
{
    $validated = $request->validate([
        'first_name' => 'required|string|max:255',
        'last_name'  => 'required|string|max:255',
        'email'      => 'required|email|unique:users,email,' . $user->id,
        'password'   => 'nullable|string|min:6|confirmed', // <-- Ajout de confirmed
        'role'       => 'required|array',
        'role.*'     => 'exists:roles,name',
    ]);

    $user->first_name = $validated['first_name'];
    $user->last_name  = $validated['last_name'];
    $user->email      = $validated['email'];
    if (!empty($validated['password'])) {
        $user->password = bcrypt($validated['password']);
    }

    $user->save();

    $user->syncRoles($validated['role']);

    return redirect()->route('users')->with('success', 'Utilisateur a été mis à jour avec succès');
}

public function edit(User $user): Response
{
    $roles = Role::all(['id', 'name']);
    $user->load('roles');

    return Inertia::render('Users/Edit', [
         'permissions' => auth()->user()->getAllPermissions()->pluck('name'),
        'user' => [
            'id' => $user->id,
            'first_name' => $user->first_name,
            'last_name' => $user->last_name,
            'email' => $user->email,
            'deleted_at' => $user->deleted_at,
            'roles' => $user->roles->pluck('name'), // ✅ renvoie ["admin"] par ex.
        ],
        'roles' => $roles->map(fn($role) => [
            'value' => $role->name,
            'label' => ucfirst($role->name),
        ]),
    ]);
}



  public function destroy(User $user)
{
    $user->forceDelete(); // 👈 supprime définitivement
    return redirect()->route('users')->with('success', 'Utilisateur supprimé définitivement.');
}

}
