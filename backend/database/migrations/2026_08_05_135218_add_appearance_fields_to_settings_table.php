<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Add appearance fields to the existing settings table.
     */
    public function up(): void
    {
        Schema::table('settings', function (Blueprint $table) {

            if (!Schema::hasColumn('settings', 'hero_image')) {
                $table->string('hero_image')
                    ->nullable()
                    ->after('favicon');
            }

            if (!Schema::hasColumn('settings', 'footer_logo')) {
                $table->string('footer_logo')
                    ->nullable()
                    ->after('hero_image');
            }

            if (!Schema::hasColumn('settings', 'primary_color')) {
                $table->string('primary_color')
                    ->default('#1D4ED8')
                    ->after('footer_logo');
            }

            if (!Schema::hasColumn('settings', 'secondary_color')) {
                $table->string('secondary_color')
                    ->default('#F59E0B')
                    ->after('primary_color');
            }
        });
    }

    /**
     * Remove appearance fields when rolling back.
     */
    public function down(): void
    {
        Schema::table('settings', function (Blueprint $table) {

            $columns = [];

            foreach ([
                'hero_image',
                'footer_logo',
                'primary_color',
                'secondary_color',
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