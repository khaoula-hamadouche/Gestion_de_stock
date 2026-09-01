<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class ColisController extends Controller
{
    public function create()
    {
        return Inertia::render('Colis/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type_livraison' => 'required|in:0,1',
            'type_colis'     => 'required|in:0,1',
            'confirmee'      => 'nullable|in:0,1',
            'client'         => 'required|string',
            'mobile_a'       => 'required|string',
            'mobile_b'       => 'nullable|string',
            'adresse'        => 'required|string',
            'id_wilaya'      => 'required|string',
            'commune'        => 'required|string',
            'total'          => 'required|numeric',
            'note'           => 'nullable|string',
            'produit'        => 'required|string',
        ]);

        $payload = [
            'Colis' => [[
                'TypeLivraison' => $validated['type_livraison'],
                'TypeColis'     => $validated['type_colis'],
                'Confrimee'     => $validated['confirmee'] ?? '',
                'Client'        => $validated['client'],
                'MobileA'       => $validated['mobile_a'],
                'MobileB'       => $validated['mobile_b'] ?? '',
                'Adresse'       => $validated['adresse'],
                'IDWilaya'      => $validated['id_wilaya'],
                'Commune'       => $validated['commune'],
                'Total'         => $validated['total'],
                'Note'          => $validated['note'] ?? '',
                'TProduit'      => $validated['produit'],
                'Source'        => '',
            ]],
        ];

        $response = Http::withHeaders([
            'token' => config('services.procolis.token'),
            'key'   => config('services.procolis.key'),
        ])->post(config('services.procolis.base_url') . '/add_colis', $payload);

        if ($response->failed()) {
            return back()->withErrors(['procolis' => 'Erreur API Procolis: ' . $response->body()]);
        }

        return back()->with('success', 'Colis envoyé avec succès.')->with('response', $response->json());
    }
}