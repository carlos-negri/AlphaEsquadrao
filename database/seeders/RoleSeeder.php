<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Role::create(['nomeRole'=>'admin']);
        Role::create(['nomeRole'=>'diretor']);
        Role::create(['nomeRole'=>'coordenador']);
        Role::create(['nomeRole'=>'voluntario']);
    }
}
