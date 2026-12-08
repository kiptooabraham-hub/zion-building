<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $table) {

            $table->id();

            /*
            |--------------------------------------------------------------------------
            | General
            |--------------------------------------------------------------------------
            */

            $table->string('company_name')->nullable();

            $table->string('company_email')->nullable();

            $table->string('company_phone')->nullable();

            $table->string('company_phone_secondary')->nullable();

            $table->text('company_address')->nullable();

            $table->longText('company_description')->nullable();

            /*
            |--------------------------------------------------------------------------
            | Branding
            |--------------------------------------------------------------------------
            */

            $table->string('logo')->nullable();

            $table->string('favicon')->nullable();

            /*
            |--------------------------------------------------------------------------
            | Social Media
            |--------------------------------------------------------------------------
            */

            $table->string('facebook')->nullable();

            $table->string('instagram')->nullable();

            $table->string('linkedin')->nullable();

            $table->string('twitter')->nullable();

            $table->string('youtube')->nullable();

            $table->string('whatsapp')->nullable();

            /*
            |--------------------------------------------------------------------------
            | Contact
            |--------------------------------------------------------------------------
            */

            $table->text('working_hours')->nullable();

            $table->longText('google_maps_embed')->nullable();

            /*
            |--------------------------------------------------------------------------
            | SEO
            |--------------------------------------------------------------------------
            */

            $table->string('seo_title')->nullable();

            $table->text('seo_description')->nullable();

            $table->string('seo_keywords')->nullable();

            /*
            |--------------------------------------------------------------------------
            | Footer
            |--------------------------------------------------------------------------
            */

            $table->text('copyright')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};