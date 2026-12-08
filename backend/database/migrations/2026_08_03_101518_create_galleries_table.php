<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Upgrade the existing galleries table.
     */
    public function up(): void
    {
        Schema::table('galleries', function (Blueprint $table) {

            $table->string('title')
                ->nullable()
                ->after('id');

            $table->string('category')
                ->nullable()
                ->after('title');

            $table->string('image')
                ->nullable()
                ->after('category');

            $table->text('description')
                ->nullable()
                ->after('image');

            $table->boolean('featured')
                ->default(false)
                ->after('description');

            $table->boolean('is_active')
                ->default(true)
                ->after('featured');

        });
    }

    /**
     * Reverse the upgrade.
     */
    public function down(): void
    {
        Schema::table('galleries', function (Blueprint $table) {

            $table->dropColumn([
                'title',
                'category',
                'image',
                'description',
                'featured',
                'is_active',
            ]);

        });
    }
};