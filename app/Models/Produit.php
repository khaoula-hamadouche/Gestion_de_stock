<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    protected $fillable = [
        'nom',
        'reference',
        'description',
        'prix_achat',
        'prix_vente',
        'quantite',
        'frais_transport',
        'frais_retour',
        'autres_frais',
        'stock_alerte'
    ];

    protected $casts = [
        'prix_achat' => 'float',
        'prix_vente' => 'float',
        'quantite' => 'integer',
        'stock_alerte' => 'integer',
        'frais_transport' => 'float',
        'frais_retour' => 'float',
        'autres_frais' => 'float',
    ];

    protected $appends = ['frais_total', 'benefice_net', 'stock_bas', 'benefice_ventes'];

    public function mouvements()
    {
        return $this->hasMany(MouvementStock::class);
    }

    public function getFraisTotalAttribute()
    {
        return ($this->frais_transport ?? 0) 
             + ($this->frais_retour ?? 0) 
             + ($this->autres_frais ?? 0);
    }

    // Ancien bénéfice (gardé pour compatibilité)
    public function getBeneficeNetAttribute()
    {
        return ($this->prix_vente - $this->prix_achat) * $this->quantite - $this->frais_total;
    }

    // ✅ NOUVEAU : Bénéfice réel des ventes seulement
    public function getBeneficeVentesAttribute()
    {
        $ventes = MouvementStock::where('produit_id', $this->id)
            ->where('type', 'vente')
            ->get();
        
        $beneficeTotal = 0;
        foreach ($ventes as $vente) {
            $prixVente = $vente->prix_unitaire ?? $this->prix_vente;
            $beneficeParUnite = $prixVente - $this->prix_achat;
            $beneficeTotal += $beneficeParUnite * abs($vente->quantite);
        }
        
        // Enlever les frais de retours (150 DA par retour)
        $nbRetours = MouvementStock::where('produit_id', $this->id)
            ->where('type', 'retour')
            ->sum('quantite');
        
        $penaliteRetours = $nbRetours * 150; // 150 DA par unité retournée
        
        return $beneficeTotal - $this->frais_total - $penaliteRetours;
    }

    public function getStockBasAttribute()
    {
        return $this->quantite <= ($this->stock_alerte ?? 5);
    }

    public function ajouterStock($quantite, $motif = null, $userId = null)
    {
        $quantiteAvant = $this->quantite;
        $this->quantite += $quantite;
        $this->save();

        MouvementStock::create([
            'produit_id' => $this->id,
            'type' => 'entree',
            'quantite' => $quantite,
            'quantite_avant' => $quantiteAvant,
            'quantite_apres' => $this->quantite,
            'motif' => $motif,
            'user_id' => $userId
        ]);

        return $this;
    }

    public function retirerStock($quantite, $prixVente = null, $client = null, $reference = null, $userId = null)
    {
        if ($this->quantite < $quantite) {
            throw new \Exception("Stock insuffisant. Disponible: {$this->quantite}");
        }

        $quantiteAvant = $this->quantite;
        $this->quantite -= $quantite;
        $this->save();

        MouvementStock::create([
            'produit_id' => $this->id,
            'type' => 'vente',
            'quantite' => $quantite,
            'quantite_avant' => $quantiteAvant,
            'quantite_apres' => $this->quantite,
            'prix_unitaire' => $prixVente ?? $this->prix_vente,
            'client' => $client,
            'reference' => $reference,
            'user_id' => $userId
        ]);

        return $this;
    }

    public function ajusterStock($nouvelleQuantite, $motif, $userId = null)
    {
        $quantiteAvant = $this->quantite;
        $difference = $nouvelleQuantite - $quantiteAvant;
        $this->quantite = $nouvelleQuantite;
        $this->save();

        MouvementStock::create([
            'produit_id' => $this->id,
            'type' => 'ajustement',
            'quantite' => $difference,
            'quantite_avant' => $quantiteAvant,
            'quantite_apres' => $this->quantite,
            'motif' => $motif,
            'user_id' => $userId
        ]);

        return $this;
    }

    // ✅ MODIFIÉ : Retour enlève 150 DA de pénalité
    public function retourStock($quantite, $motif = null, $userId = null)
    {
        $quantiteAvant = $this->quantite;
        $this->quantite += $quantite;
        $this->save();

        MouvementStock::create([
            'produit_id' => $this->id,
            'type' => 'retour',
            'quantite' => $quantite,
            'quantite_avant' => $quantiteAvant,
            'quantite_apres' => $this->quantite,
            'motif' => $motif,
            'user_id' => $userId,
            'prix_unitaire' => -150 // Pénalité de 150 DA par retour
        ]);

        return $this;
    }
}