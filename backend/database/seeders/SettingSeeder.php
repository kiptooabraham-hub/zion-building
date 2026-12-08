<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Setting;

class SettingSeeder extends Seeder
{
    /**
     * Seed the application's settings.
     */
    public function run(): void
    {
        Setting::firstOrCreate(
            ['company_email' => 'info@zionbuilding.co.ke'],
            [
                // Company Information
                'company_name'   => 'ZION BUILDING AND PLUMBING LIMITED',
                'company_email'  => 'info@zionbuilding.co.ke',
                'company_phone'  => '+254792794712',
                'whatsapp'       => '+254792794712',

                // Location
                'address'        => 'Kericho, Kenya',
                'city'           => 'Kericho',
                'country'        => 'Kenya',

                // Branding
                'logo'           => null,
                'favicon'        => null,

                // Homepage
                'hero_title'     => 'Building Excellence. Delivering Quality.',
                'hero_subtitle'  => 'Professional construction, plumbing, renovations, civil engineering and maintenance services across Kenya.',

                'hero_image'     => null,

                // Social Media
                'facebook'       => null,
                'instagram'      => null,
                'linkedin'       => null,
                'twitter'        => null,
                'youtube'        => null,

                // Google Map
                'google_map'     => null,

                // Business Hours
                'opening_hours'  => 'Monday - Saturday: 8:00 AM - 5:30 PM',

                // Website Status
                'active'         => true,
            ]
        );
    }
}