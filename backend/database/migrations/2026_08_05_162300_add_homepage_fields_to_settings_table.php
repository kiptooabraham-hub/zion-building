<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Add homepage fields to the existing settings table.
     */
    public function up(): void
    {
        Schema::table('settings', function (Blueprint $table) {

            if (!Schema::hasColumn('settings', 'hero_title')) {
                $table->string('hero_title')
                    ->nullable()
                    ->after('hero_image');
            }

            if (!Schema::hasColumn('settings', 'hero_subtitle')) {
                $table->text('hero_subtitle')
                    ->nullable()
                    ->after('hero_title');
            }

            if (!Schema::hasColumn('settings', 'hero_primary_button')) {
                $table->string('hero_primary_button')
                    ->default('Request a Quote');
            }

            if (!Schema::hasColumn('settings', 'hero_primary_link')) {
                $table->string('hero_primary_link')
                    ->default('/contact');
            }

            if (!Schema::hasColumn('settings', 'hero_secondary_button')) {
                $table->string('hero_secondary_button')
                    ->default('View Projects');
            }

            if (!Schema::hasColumn('settings', 'hero_secondary_link')) {
                $table->string('hero_secondary_link')
                    ->default('/projects');
            }

        });
    }

    /**
     * Remove homepage fields when rolling back.
     */
    public function down(): void
    {
        Schema::table('settings', function (Blueprint $table) {

            $columns = [];

            foreach ([
                'hero_title',
                'hero_subtitle',
                'hero_primary_button',
                'hero_primary_link',
                'hero_secondary_button',
                'hero_secondary_link',
            ] as $column) {

                if (Schema::hasColumn('settings', $column)) {
                    $columns[] = $column;
                }
            }

            if (!empty($columns)) {
                $table->dropColumn($columns);
            }

        });
    }
};