<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use App\Models\MouvementStock;
use App\Models\Frais;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Barryvdh\DomPDF\Facade\Pdf;

class ProduitController extends Controller
{
    /**
     * Afficher la liste des produits avec filtrage par période
     */
    public function index(Request $request)
    {
        // Récupérer le type de filtre (jour, semaine, mois)
        $typeFiltrage = $request->input('type_filtrage', 'mois');
        $dateSelectionnee = $request->input('date', Carbon::now()->format('Y-m-d'));

        // Calculer les dates de début et fin selon le type de filtrage
        switch ($typeFiltrage) {
            case 'jour':
                $dateDebut = Carbon::parse($dateSelectionnee)->startOfDay();
                $dateFin = Carbon::parse($dateSelectionnee)->endOfDay();
                break;
            
            case 'semaine':
                $dateDebut = Carbon::parse($dateSelectionnee)->startOfWeek();
                $dateFin = Carbon::parse($dateSelectionnee)->endOfWeek();
                break;
            
            case 'mois':
            default:
                $dateDebut = Carbon::parse($dateSelectionnee)->startOfMonth();
                $dateFin = Carbon::parse($dateSelectionnee)->endOfMonth();
                break;
        }

        $produits = Produit::with(['mouvements' => function($query) use ($dateDebut, $dateFin) {
            $query->whereBetween('created_at', [$dateDebut, $dateFin])
                  ->latest()
                  ->limit(5);
        }])->get();

        // Calculer les bénéfices pour la période sélectionnée
        $produits = $produits->map(function($produit) use ($dateDebut, $dateFin) {
            // BÉNÉFICE DE LA PÉRIODE
            $ventes = MouvementStock::where('produit_id', $produit->id)
                ->where('type', 'vente')
                ->whereBetween('created_at', [$dateDebut, $dateFin])
                ->get();
            
            $beneficePeriode = 0;
            foreach ($ventes as $vente) {
                $prixVente = $vente->prix_unitaire ?? $produit->prix_vente;
                $beneficeParUnite = $prixVente - $produit->prix_achat;
                $beneficePeriode += $beneficeParUnite * abs($vente->quantite);
            }
            
            // Retours de la période
            $retoursQuantite = MouvementStock::where('produit_id', $produit->id)
                ->where('type', 'retour')
                ->whereBetween('created_at', [$dateDebut, $dateFin])
                ->sum('quantite');
            
            $beneficePeriode -= ($retoursQuantite * 150);
            
            // Calculer les frais proportionnels à la période si nécessaire
            // Pour simplifier, on soustrait les frais totaux une seule fois
            $beneficePeriode -= $produit->frais_total;
            
            $produit->benefice_periode = $beneficePeriode;
            
            // BÉNÉFICE TOTAL (toutes périodes)
            $toutesVentes = MouvementStock::where('produit_id', $produit->id)
                ->where('type', 'vente')
                ->get();
            
            $beneficeTotal = 0;
            foreach ($toutesVentes as $vente) {
                $prixVente = $vente->prix_unitaire ?? $produit->prix_vente;
                $beneficeParUnite = $prixVente - $produit->prix_achat;
                $beneficeTotal += $beneficeParUnite * abs($vente->quantite);
            }
            
            // Tous les retours
            $tousRetours = MouvementStock::where('produit_id', $produit->id)
                ->where('type', 'retour')
                ->sum('quantite');
            
            $beneficeTotal -= ($tousRetours * 150);
            $beneficeTotal -= $produit->frais_total;
            
            $produit->benefice_total = $beneficeTotal;
            
            return $produit;
        });

        // STATISTIQUES PÉRIODE SÉLECTIONNÉE
        $ventesPeriode = MouvementStock::where('type', 'vente')
            ->whereBetween('created_at', [$dateDebut, $dateFin])
            ->sum('quantite');

        $entreesPeriode = MouvementStock::where('type', 'entree')
            ->whereBetween('created_at', [$dateDebut, $dateFin])
            ->sum('quantite');

        $retoursPeriode = MouvementStock::where('type', 'retour')
            ->whereBetween('created_at', [$dateDebut, $dateFin])
            ->sum('quantite');

        $beneficeTotalPeriode = $produits->sum('benefice_periode');

        // Calculer le total des frais de la période
        $fraisPeriode = Frais::whereBetween('created_at', [$dateDebut, $dateFin])->sum('montant');

        // Déduire les frais du bénéfice
        $beneficeTotalPeriode -= $fraisPeriode;

        // Capital investi (valeur actuelle du stock)
        $capitalInvesti = $produits->sum(function($produit) {
            return $produit->prix_achat * $produit->quantite;
        });
        
        $ventesAujourdHui = MouvementStock::where('type', 'vente')
            ->whereDate('created_at', Carbon::today())
            ->sum('quantite');

        $statistiques = [
            'ventes_periode' => $ventesPeriode,
            'entrees_periode' => $entreesPeriode,
            'ventes_aujourdhui' => $ventesAujourdHui,
            'retours_periode' => $retoursPeriode,
            'produits_stock_bas' => Produit::whereRaw('quantite <= stock_alerte')->count(),
            'benefice_total_periode' => $beneficeTotalPeriode,
            'capital_investi' => $capitalInvesti,
            'frais_periode' => $fraisPeriode,
        ];

        return Inertia::render('Produits/Index', [
            'produits' => $produits,
            'statistiques' => $statistiques,
            'typeFiltrage' => $typeFiltrage,
            'dateSelectionnee' => $dateSelectionnee,
            'dateDebut' => $dateDebut->format('Y-m-d'),
            'dateFin' => $dateFin->format('Y-m-d'),
        ]);
    }

    /**
     * Enregistrer un nouveau produit
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom' => 'required|string|max:255',
            'reference' => 'required|string|unique:produits',
            'description' => 'nullable|string',
            'prix_achat' => 'required|numeric|min:0',
            'prix_vente' => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
            'stock_alerte' => 'nullable|integer|min:0',
        ]);

        $produit = Produit::create($data);

        // Créer un mouvement initial si quantite > 0
        if ($data['quantite'] > 0) {
            $produit->ajouterStock(
                $data['quantite'], 
                'Stock initial lors de la création du produit',
                auth()->id()
            );
        }

        return redirect()->back()->with('success', 'Produit ajouté avec succès');
    }

    /**
     * Mettre à jour un produit
     */
    public function update(Request $request, Produit $produit)
    {
        $data = $request->validate([
            'nom' => 'required|string|max:255',
            'reference' => 'required|string|unique:produits,reference,' . $produit->id,
            'description' => 'nullable|string',
            'prix_achat' => 'required|numeric|min:0',
            'prix_vente' => 'required|numeric|min:0',
            'stock_alerte' => 'nullable|integer|min:0',
            'frais_transport' => 'nullable|numeric|min:0',
            'frais_retour' => 'nullable|numeric|min:0',
            'autres_frais' => 'nullable|numeric|min:0',
        ]);

        $produit->update($data);

        return redirect()->back()->with('success', 'Produit modifié avec succès');
    }

    /**
     * Supprimer un produit
     */
    public function destroy(Produit $produit)
    {
        $produit->delete();

        return redirect()->back()->with('success', 'Produit supprimé avec succès');
    }

    /**
     * Afficher les détails d'un produit avec son historique
     */
    public function show(Produit $produit)
    {
        $mouvements = MouvementStock::where('produit_id', $produit->id)
            ->with('user')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Stock/Historique', [
            'produit' => $produit,
            'mouvements' => $mouvements
        ]);
    }

    public function genererTicket(Produit $produit) 
    {
        $pdf = Pdf::loadView('pdf.ticket', compact('produit'))
            ->setPaper([0, 0, 566.93, 1133.86], 'portrait');
         
        return $pdf->stream("ticket_{$produit->reference}.pdf");
    }
}