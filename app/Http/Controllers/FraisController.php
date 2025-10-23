<?php

namespace App\Http\Controllers;

use App\Models\Frais;
use Illuminate\Http\Request;

class FraisController extends Controller
{
    public function storeTransport(Request $request)
    {
        $data = $request->validate([
            'montant' => 'required|numeric|min:0',
            'description' => 'required|string|max:500',
        ]);

        Frais::create([
            'type' => 'transport',
            'montant' => $data['montant'],
            'description' => $data['description'],
            'user_id' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Frais de transport ajouté');
    }

    public function storeAutres(Request $request)
    {
        $data = $request->validate([
            'montant' => 'required|numeric|min:0',
            'description' => 'required|string|max:500',
        ]);

        Frais::create([
            'type' => 'autres',
            'montant' => $data['montant'],
            'description' => $data['description'],
            'user_id' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Autres frais ajouté');
    }

    public function historique()
    {
        $frais = Frais::with('user')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return inertia('Frais/Historique', [
            'frais' => $frais
        ]);
    }
    public function destroy(Frais $frais)
{
    $frais->delete();
    return redirect()->back()->with('success', 'Frais supprimé avec succès');
}
}