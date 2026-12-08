<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        /*
         * These fields are used by the current settings API and admin UI.
         * Some were missing from the original settings-table migrations.
         * Add only missing columns so this migration can safely resume
         * after a partially completed deployment.
         */
        $missingColumns = [];

        if (!Schema::hasColumn('settings', 'address')) {
            $missingColumns[] = 'address';
        }

        if (!Schema::hasColumn('settings', 'city')) {
            $missingColumns[] = 'city';
        }

        if (!Schema::hasColumn('settings', 'country')) {
            $missingColumns[] = 'country';
        }

        if (!Schema::hasColumn('settings', 'google_map')) {
            $missingColumns[] = 'google_map';
        }

        if (!Schema::hasColumn('settings', 'opening_hours')) {
            $missingColumns[] = 'opening_hours';
        }

        if (!Schema::hasColumn('settings', 'active')) {
            $missingColumns[] = 'active';
        }

        if (!empty($missingColumns)) {
            Schema::table('settings', function (Blueprint $table) use ($missingColumns) {
                foreach ($missingColumns as $column) {
                    switch ($column) {
                        case 'address':
                            $table->text('address')->nullable();
                            break;
                        case 'city':
                            $table->string('city')->nullable();
                            break;
                        case 'country':
                            $table->string('country')->nullable();
                            break;
                        case 'google_map':
                            $table->text('google_map')->nullable();
                            break;
                        case 'opening_hours':
                            $table->text('opening_hours')->nullable();
                            break;
                        case 'active':
                            $table->boolean('active')->default(true);
                            break;
                    }
                }
            });
        }

        /*
         * Change only columns that actually exist. This also makes the
         * migration tolerant of schema differences between deployments.
         */
        $nullableChanges = [
            'company_name' => fn (Blueprint $table) => $table->string('company_name')->nullable()->change(),
            'company_tagline' => fn (Blueprint $table) => $table->string('company_tagline')->nullable()->change(),
            'company_email' => fn (Blueprint $table) => $table->string('company_email')->nullable()->change(),
            'company_phone' => fn (Blueprint $table) => $table->string('company_phone')->nullable()->change(),
            'whatsapp' => fn (Blueprint $table) => $table->string('whatsapp')->nullable()->change(),
            'address' => fn (Blueprint $table) => $table->text('address')->nullable()->change(),
            'city' => fn (Blueprint $table) => $table->string('city')->nullable()->change(),
            'country' => fn (Blueprint $table) => $table->string('country')->nullable()->change(),
            'logo' => fn (Blueprint $table) => $table->string('logo')->nullable()->change(),
            'favicon' => fn (Blueprint $table) => $table->string('favicon')->nullable()->change(),
            'hero_title' => fn (Blueprint $table) => $table->string('hero_title')->nullable()->change(),
            'hero_subtitle' => fn (Blueprint $table) => $table->text('hero_subtitle')->nullable()->change(),
            'hero_image' => fn (Blueprint $table) => $table->string('hero_image')->nullable()->change(),
            'about' => fn (Blueprint $table) => $table->text('about')->nullable()->change(),
            'website_title' => fn (Blueprint $table) => $table->string('website_title')->nullable()->change(),
            'meta_description' => fn (Blueprint $table) => $table->text('meta_description')->nullable()->change(),
            'meta_keywords' => fn (Blueprint $table) => $table->text('meta_keywords')->nullable()->change(),
            'footer_text' => fn (Blueprint $table) => $table->text('footer_text')->nullable()->change(),
            'footer_logo' => fn (Blueprint $table) => $table->string('footer_logo')->nullable()->change(),
            'primary_color' => fn (Blueprint $table) => $table->string('primary_color')->nullable()->change(),
            'secondary_color' => fn (Blueprint $table) => $table->string('secondary_color')->nullable()->change(),
            'facebook' => fn (Blueprint $table) => $table->string('facebook')->nullable()->change(),
            'instagram' => fn (Blueprint $table) => $table->string('instagram')->nullable()->change(),
            'linkedin' => fn (Blueprint $table) => $table->string('linkedin')->nullable()->change(),
            'twitter' => fn (Blueprint $table) => $table->string('twitter')->nullable()->change(),
            'youtube' => fn (Blueprint $table) => $table->string('youtube')->nullable()->change(),
            'tiktok' => fn (Blueprint $table) => $table->string('tiktok')->nullable()->change(),
            'google_map' => fn (Blueprint $table) => $table->text('google_map')->nullable()->change(),
            'opening_hours' => fn (Blueprint $table) => $table->text('opening_hours')->nullable()->change(),
            'hero_primary_button' => fn (Blueprint $table) => $table->string('hero_primary_button')->nullable()->change(),
            'hero_primary_link' => fn (Blueprint $table) => $table->string('hero_primary_link')->nullable()->change(),
            'hero_secondary_button' => fn (Blueprint $table) => $table->string('hero_secondary_button')->nullable()->change(),
            'hero_secondary_link' => fn (Blueprint $table) => $table->string('hero_secondary_link')->nullable()->change(),
        ];

        foreach ($nullableChanges as $column => $change) {
            if (Schema::hasColumn('settings', $column)) {
                Schema::table('settings', function (Blueprint $table) use ($change) {
                    $change($table);
                });
            }
        }

        if (Schema::hasColumn('settings', 'active')) {
            Schema::table('settings', function (Blueprint $table) {
                $table->boolean('active')->default(true)->change();
            });
        }
    }

    public function down(): void
    {
        // Intentionally left empty because reverting nullable fields
        // could fail when existing records contain NULL values.
    }
};
