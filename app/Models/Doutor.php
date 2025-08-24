<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Doutor extends Voluntario
{
    public function visitas()
    {
        return $this->belongsToMany(Visita::class, 'doutor_visita');
    }
}
