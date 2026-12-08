<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('galleries', function (Blueprint $table) {
            $table->string('title')->nullable()->change();
            $table->string('category')->nullable()->change();
            $table->text('description')->nullable()->change();
            $table->boolean('featured')->default(false)->change();
        });
    }

    public function down(): void
    {
        Schema::table('galleries', function (Blueprint $table) {
            $table->string('title')->nullable(false)->change();
            $table->string('category')->nullable(false)->change();
            $table->text('description')->nullable(false)->change();
            $table->boolean('featured')->default(false)->change();
        });
    }
};