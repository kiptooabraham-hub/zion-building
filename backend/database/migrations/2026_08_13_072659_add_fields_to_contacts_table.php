<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasColumn('contacts', 'name')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->string('name')->after('id');
            });
        }

        if (!Schema::hasColumn('contacts', 'email')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->string('email')->after('name');
            });
        }

        if (!Schema::hasColumn('contacts', 'phone')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->string('phone')->nullable()->after('email');
            });
        }

        if (!Schema::hasColumn('contacts', 'subject')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->string('subject')->after('phone');
            });
        }

        if (!Schema::hasColumn('contacts', 'message')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->text('message')->after('subject');
            });
        }

        if (!Schema::hasColumn('contacts', 'is_read')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->boolean('is_read')
                    ->default(false)
                    ->after('message');
            });
        }
    }

    public function down(): void
    {
        // Intentionally left empty.
        //
        // These columns may have existed before this repair migration,
        // so removing them here could destroy the original schema.
    }
};