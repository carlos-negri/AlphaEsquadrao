<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Voluntario extends Model
{
    protected $fillable = ['nomeVoluntario', 'nomeDoutor'];

    public function visitas(){
        return $this->belongsToMany(
            Visita::class,
            'doutor_visita',
            'voluntario_id',
            'visita_id'
        )->withTimestamps();
}
}
