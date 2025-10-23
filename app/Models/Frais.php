<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Frais extends Model
{
    protected $fillable = ['type', 'montant', 'description', 'user_id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}