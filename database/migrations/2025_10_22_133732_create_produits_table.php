<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
 public function up()
{
    Schema::create('produits', function (Blueprint $table) {
        $table->id();
        $table->string('nom');
        $table->string('reference')->unique();
        $table->text('description')->nullable();
        $table->decimal('prix_achat', 10, 2);
        $table->decimal('prix_vente', 10, 2);
        $table->integer('quantite');
        $table->decimal('frais_transport', 10, 2)->nullable();
        $table->decimal('frais_retour', 10, 2)->nullable();
        $table->decimal('autres_frais', 10, 2)->nullable();
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('produits');
    }
};
