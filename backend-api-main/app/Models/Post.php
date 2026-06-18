<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    // Menentukan kolom mana saja yang boleh diisi secara massal
    protected $fillable = [
        'title',
        'body',
    ];

    // RELASI: Satu Post dimiliki oleh satu User
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
