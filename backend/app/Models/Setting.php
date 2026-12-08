<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = [
        'company_name',
        'company_tagline',
        'company_email',
        'company_phone',
        'whatsapp',

        'address',
        'city',
        'country',

        'logo',
        'favicon',

        'hero_title',
        'hero_subtitle',
        'hero_image',

        'about',

        'website_title',
        'meta_description',
        'meta_keywords',

        'footer_text',
        'footer_logo',

        'primary_color',
        'secondary_color',

        'facebook',
        'instagram',
        'linkedin',
        'twitter',
        'youtube',
        'tiktok',

        'google_map',
        'opening_hours',

        'active',

        'hero_primary_button',
        'hero_primary_link',
        'hero_secondary_button',
        'hero_secondary_link',
    ];

    protected $casts = [
        'active' => 'boolean',
    ];
}