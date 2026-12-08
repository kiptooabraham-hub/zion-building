<?php

namespace App\Http\Resources;

use Illuminate\Support\Facades\Storage;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [

            'id' => $this->id,

            // Company
            'company_name' => $this->company_name,
            'company_tagline' => $this->company_tagline,
            'company_email' => $this->company_email,
            'company_phone' => $this->company_phone,
            'whatsapp' => $this->whatsapp,
            'address' => $this->address,
            'city' => $this->city,
            'country' => $this->country,

            // Branding
            'logo' => $this->logo
                ? Storage::disk('public')->url($this->logo)
                : null,

            'favicon' => $this->favicon
                ? Storage::disk('public')->url($this->favicon)
                : null,

            'footer_logo' => $this->footer_logo
                ? Storage::disk('public')->url($this->footer_logo)
                : null,

            // Hero
            'hero_title' => $this->hero_title,
            'hero_subtitle' => $this->hero_subtitle,

            'hero_image' => $this->hero_image
                ? Storage::disk('public')->url($this->hero_image)
                : null,

            'hero_primary_button' => $this->hero_primary_button,
            'hero_primary_link' => $this->hero_primary_link,

            'hero_secondary_button' => $this->hero_secondary_button,
            'hero_secondary_link' => $this->hero_secondary_link,

            // About
            'about' => $this->about,

            // Contact
            'google_map' => $this->google_map,
            'opening_hours' => $this->opening_hours,

            // Social
            'facebook' => $this->facebook,
            'instagram' => $this->instagram,
            'linkedin' => $this->linkedin,
            'twitter' => $this->twitter,
            'youtube' => $this->youtube,
            'tiktok' => $this->tiktok,

            // SEO
            'website_title' => $this->website_title,
            'meta_description' => $this->meta_description,
            'meta_keywords' => $this->meta_keywords,

            // Footer
            'footer_text' => $this->footer_text,

            // Theme
            'primary_color' => $this->primary_color,
            'secondary_color' => $this->secondary_color,

            // Status
            'active' => (bool) $this->active,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}