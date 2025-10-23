<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <style>
        @page {
            size: 40mm 20mm; /* Taille exacte de ton autocollant */
            margin: 0;
        }

        html, body {
            width: 40mm;
            height: 20mm;
            margin: 0;
            padding: 0;
            overflow: hidden;
            background: white;
            font-family: 'Arial Black', Arial, sans-serif;
        }

        .container {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column; /* pour tout centrer verticalement */
            align-items: center;
            justify-content: center;
            text-align: center;
        }

        /* Nom de la boutique */
        .boutique {
            font-family: 'Poppins', Arial, sans-serif;
            font-size: 8pt;
            font-weight: 700;
            color: #000;
            text-transform: uppercase;
            margin-bottom: 2mm;
        }

        /* Prix */
        .prix {
            display: flex;
            align-items: baseline;
            justify-content: center;
            font-size: 25pt;
            font-weight: 900;
            color: #000;
            line-height: 1;
        }

        .prix .devise {
            font-size: 7pt;
            margin-left: 2pt;
            font-weight: bold;
        }

        /* Nom du produit */
        .nom {
            font-size: 7pt;
            font-weight: 600;
            color: #000;
            margin-top: 1mm;
            text-transform: uppercase;
        }

        /* Référence (optionnelle) */
        .ref {
            font-size: 6pt;
            color: #555;
            margin-top: 1mm;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="boutique">Boutique de princesse</div>

        <div class="prix">
            {{ $produit->prix_vente ? number_format($produit->prix_vente, 0, '', '') : '' }}
            <span class="devise">DA</span>
        </div>

        <div class="nom">{{ strtoupper($produit->nom ?? '') }}</div>

    </div>
</body>
</html>
