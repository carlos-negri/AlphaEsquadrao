<?php

namespace App\Http\Controllers;

use App\Models\Voluntario;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VoluntarioController extends Controller
{
    public function index(){
        $voluntarios = Voluntario::all();
        return Inertia::render('Voluntarios/Index',compact('voluntarios'));
    }

    public function cadastrar(){
        return Inertia::render('Voluntarios/CadastrarVoluntario',[]);
    }

    public function store(Request $request){
        $request->validate([
            'nomeVoluntario' => 'required|string|max:255',
            'nomeDoutor' => 'required|string|max:255',
        ]);

        Voluntario::create($request->all());
        return redirect()->route('voluntarios.index')->with('message','Voluntário cadastrado com sucesso!');
    }

    public function destroy (Voluntario $voluntario ){
        $voluntario->delete();
        return redirect()->route('voluntarios.index')->with('message', 'Voluntário apagado com sucesso!');
    }

    public function edit (Voluntario $voluntario ){
        return Inertia::render('Voluntarios/EditarVoluntario',compact('voluntario'));
    }

    public function update (Request $request, Voluntario $voluntario){
        $request->validate([
            'nomeVoluntario' => 'required|string|max:255',
            'nomeDoutor' => 'required|string|max:255',
        ]);

        $voluntario->update([
            'nomeVoluntario'=> $request->input('nomeVoluntario'),
            'nomeDoutor' => $request->input('nomeDoutor'),
        ]);
        return redirect()->route('voluntarios.index')->with('message','Voluntário editado com sucesso!');
    }
}
