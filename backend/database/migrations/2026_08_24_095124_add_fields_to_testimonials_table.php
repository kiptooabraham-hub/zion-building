<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('testimonials', function (Blueprint $table) {

            if (!Schema::hasColumn('testimonials', 'name')) {
                $table->string('name')->after('id');
            }

            if (!Schema::hasColumn('testimonials', 'company')) {
                $table->string('company')->nullable()->after('name');
            }

            if (!Schema::hasColumn('testimonials', 'position')) {
                $table->string('position')->nullable()->after('company');
            }

            if (!Schema::hasColumn('testimonials', 'photo')) {
                $table->string('photo')->nullable()->after('position');
            }

            if (!Schema::hasColumn('testimonials', 'testimonial')) {
                $table->text('testimonial')->after('photo');
            }

            if (!Schema::hasColumn('testimonials', 'rating')) {
                $table->unsignedTinyInteger('rating')
                    ->default(5)
                    ->after('testimonial');
            }

            if (!Schema::hasColumn('testimonials', 'featured')) {
                $table->boolean('featured')
                    ->default(false)
                    ->after('rating');
            }

            if (!Schema::hasColumn('testimonials', 'is_active')) {
                $table->boolean('is_active')
                    ->default(true)
                    ->after('featured');
            }
        });
    }

    public function down(): void
    {
        Schema::table('testimonials', function (Blueprint $table) {

            $columns = [
                'name',
                'company',
                'position',
                'photo',
                'testimonial',
                'rating',
                'featured',
                'is_active',
            ];

            foreach ($columns as $column) {
                if (Schema::hasColumn('testimonials', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};