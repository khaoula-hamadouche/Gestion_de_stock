<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin Test', // Facultatif
            'email' => 'test@example.com',
            'password' => Hash::make('12345678'), // ✅ hachage obligatoire
        ]);
    }
}
