<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('settings', function (Blueprint $table) {

            // Company
            if (!Schema::hasColumn('settings', 'company_tagline')) {
                $table->string('company_tagline')
                    ->nullable()
                    ->after('company_name');
            }

            // About
            if (!Schema::hasColumn('settings', 'about')) {
                $table->longText('about')
                    ->nullable()
                    ->after('hero_image');
            }

            // SEO
            if (!Schema::hasColumn('settings', 'website_title')) {
                $table->string('website_title')
                    ->nullable()
                    ->after('about');
            }

            if (!Schema::hasColumn('settings', 'meta_description')) {
                $table->text('meta_description')
                    ->nullable()
                    ->after('website_title');
            }

            if (!Schema::hasColumn('settings', 'meta_keywords')) {
                $table->text('meta_keywords')
                    ->nullable()
                    ->after('meta_description');
            }

            // Footer
            if (!Schema::hasColumn('settings', 'footer_text')) {
                $table->text('footer_text')
                    ->nullable()
                    ->after('meta_keywords');
            }

            // Social media
            if (!Schema::hasColumn('settings', 'tiktok')) {
                $table->string('tiktok')
                    ->nullable()
                    ->after('youtube');
            }
        });
    }

    public function down(): void
    {
        Schema::table('settings', function (Blueprint $table) {

            $columns = [
                'company_tagline',
                'about',
                'website_title',
                'meta_description',
                'meta_keywords',
                'footer_text',
                'tiktok',
            ];

            foreach ($columns as $column) {
                if (Schema::hasColumn('settings', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};