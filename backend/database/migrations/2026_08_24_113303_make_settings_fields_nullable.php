<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('settings', function (Blueprint $table) {
            $table->string('company_name')->nullable()->change();
            $table->string('company_tagline')->nullable()->change();
            $table->string('company_email')->nullable()->change();
            $table->string('company_phone')->nullable()->change();
            $table->string('whatsapp')->nullable()->change();

            $table->text('address')->nullable()->change();
            $table->string('city')->nullable()->change();
            $table->string('country')->nullable()->change();

            $table->string('logo')->nullable()->change();
            $table->string('favicon')->nullable()->change();

            $table->string('hero_title')->nullable()->change();
            $table->text('hero_subtitle')->nullable()->change();
            $table->string('hero_image')->nullable()->change();

            $table->text('about')->nullable()->change();

            $table->string('website_title')->nullable()->change();
            $table->text('meta_description')->nullable()->change();
            $table->text('meta_keywords')->nullable()->change();

            $table->text('footer_text')->nullable()->change();
            $table->string('footer_logo')->nullable()->change();

            $table->string('primary_color')->nullable()->change();
            $table->string('secondary_color')->nullable()->change();

            $table->string('facebook')->nullable()->change();
            $table->string('instagram')->nullable()->change();
            $table->string('linkedin')->nullable()->change();
            $table->string('twitter')->nullable()->change();
            $table->string('youtube')->nullable()->change();
            $table->string('tiktok')->nullable()->change();

            $table->text('google_map')->nullable()->change();
            $table->text('opening_hours')->nullable()->change();

            $table->string('hero_primary_button')->nullable()->change();
            $table->string('hero_primary_link')->nullable()->change();
            $table->string('hero_secondary_button')->nullable()->change();
            $table->string('hero_secondary_link')->nullable()->change();

            $table->boolean('active')->default(true)->change();
        });
    }

    public function down(): void
    {
        // Intentionally left empty because reverting these nullable
        // fields back to NOT NULL could fail if NULL values exist.
    }
};