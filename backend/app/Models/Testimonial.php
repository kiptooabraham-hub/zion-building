<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [

        'name',

        'company',

        'position',

        'photo',

        'testimonial',

        'rating',

        'featured',

        'is_active',

    ];

    protected $casts = [

        'featured' => 'boolean',

        'is_active' => 'boolean',

        'rating' => 'integer',

    ];
}