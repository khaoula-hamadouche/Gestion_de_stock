<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use App\Models\MouvementStock;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StockController extends Controller
{
    /**
     * Vendre un produit
     */
    public function vendre(Request $request, Produit $produit)
    {
        $data = $request->validate([
            'quantite' => 'required|integer|min:1',
            'prix_vente' => 'nullable|numeric|min:0',
            'client' => 'nullable|string|max:255',
            'reference' => 'nullable|string|max:255',
        ]);

        try {
            $produit->retirerStock(
                $data['quantite'],
                $data['prix_vente'] ?? null,
                $data['client'] ?? null,
                $data['reference'] ?? null,
                auth()->id()
            );

            return redirect()->back()->with('success', 'Vente enregistrée avec succès');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Ajouter du stock
     */
    public function ajouterStock(Request $request, Produit $produit)
    {
        $data = $request->validate([
            'quantite' => 'required|integer|min:1',
            'motif' => 'nullable|string|max:500',
        ]);

        $produit->ajouterStock($data['quantite'], $data['motif'] ?? null, auth()->id());

        return redirect()->back()->with('success', 'Stock ajouté avec succès');
    }

    /**
     * Ajuster le stock
     */
    public function ajusterStock(Request $request, Produit $produit)
    {
        $data = $request->validate([
            'nouvelle_quantite' => 'required|integer|min:0',
            'motif' => 'required|string|max:500',
        ]);

        $produit->ajusterStock($data['nouvelle_quantite'], $data['motif'], auth()->id());

        return redirect()->back()->with('success', 'Stock ajusté avec succès');
    }

    /**
     * Retour de produit
     */
    public function retourStock(Request $request, Produit $produit)
    {
        $data = $request->validate([
            'quantite' => 'required|integer|min:1',
            'motif' => 'nullable|string|max:500',
        ]);

        $produit->retourStock($data['quantite'], $data['motif'] ?? null, auth()->id());

        return redirect()->back()->with('success', 'Retour enregistré avec succès');
    }

    /**
     * Historique des mouvements d'un produit
     */
 /**
 * Historique des mouvements d'un produit
 */
   public function historique(Produit $produit)
    {
        $mouvements = MouvementStock::where('produit_id', $produit->id)
            ->with('user')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Stock/Historique', [ // ✅ Correct
            'produit' => $produit,
            'mouvements' => $mouvements
        ]);
    }
    /**
     * Tous les mouvements de stock
     */
    public function tousLesHistoriques()
    {
        $mouvements = MouvementStock::with(['produit', 'user'])
            ->orderBy('created_at', 'desc')
            ->paginate(50);

        return Inertia::render('Stock/TousHistoriques', [
            'mouvements' => $mouvements
        ]);
    }
}