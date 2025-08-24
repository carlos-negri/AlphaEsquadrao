<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visita extends Model
{
    protected $fillable = [
        'hospital_id',
        'data_visita',
        'hora_visita',
        'paisana_id',
    ];
    
    public function doutores()
{
    return $this->belongsToMany(
        Voluntario::class,
        'doutor_visita', // tabela pivot
        'visita_id',     // chave estrangeira da visita na tabela pivot
        'voluntario_id'  // chave estrangeira do voluntário na tabela pivot
    )->withTimestamps();
}
public function hospitalRel()
{
    return $this->belongsTo(Hospital::class, 'hospital_id');
}
public function paisanaRel()
{
    return $this->belongsTo(Voluntario::class, 'paisana_id');
}
}
