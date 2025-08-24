<?php

namespace App\Http\Controllers;

use App\Models\Hospital;
use App\Models\Visita;
use App\Models\Voluntario;
use Inertia\Inertia;
use Illuminate\Http\Request;

class VisitaController extends Controller
{

    public function index()
    {
        $visitas = Visita::with(['doutores', 'hospitalRel', 'paisanaRel'])->get();
        return Inertia::render('Visitas/Index', [
            'visitas' => $visitas,
            'flash' => session('message') ? ['message' => session('message')] : [],
        ]);
    }


    public function agendar()
    {
        $hospitais = Hospital::all();
        $voluntarios = Voluntario::all();

        return Inertia::render('Visitas/Agendar', [
            'hospitais' => $hospitais,
            'voluntarios' => $voluntarios,
            'flash' => session('message') ? ['message' => session('message')] : [],
        ]);
    }

    public function destroy (Visita $visita ){
        $visita->delete();
        return redirect()->route('visitas.index')->with('message', 'Visita apagada com sucesso!');
    }

    public function edit(Visita $visita){
        return Inertia::render('Visitas/EditarVisita',compact('visita'));
    }


    public function store(Request $request)
    {

        $request->validate([
            'hospital'     => 'required|exists:hospitais,id',
            'doutor1'      => 'required|exists:voluntarios,id',
            'doutor2'      => 'required|exists:voluntarios,id',
            'doutor3'      => 'nullable|exists:voluntarios,id',
            'paisana'      => 'nullable|exists:voluntarios,id',
            'data_visita'  => 'required|date',
            'hora_visita'  => 'required|date_format:H:i',
        ]);


        $visita = Visita::create([
            'hospital_id'  => $request->hospital,
            'data_visita'  => $request->data_visita,
            'hora_visita'  => $request->hora_visita,
            'paisana_id'   => $request->paisana,
        ]);


        $doutores = array_filter([$request->doutor1, $request->doutor2, $request->doutor3]);
        $visita->doutores()->sync($doutores);


        return redirect()->route('visitas.index')
                         ->with('message', 'Visita cadastrada com sucesso!');
    }
}
