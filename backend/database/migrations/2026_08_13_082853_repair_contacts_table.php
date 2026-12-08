<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Add phone if missing
        if (!Schema::hasColumn('contacts', 'phone')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->string('phone')->nullable()->after('email');
            });
        }

        // Add subject if missing
        if (!Schema::hasColumn('contacts', 'subject')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->string('subject')->nullable()->after('phone');
            });
        }

        // Add message if missing
        if (!Schema::hasColumn('contacts', 'message')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->text('message')->nullable()->after('subject');
            });
        }

        // Add is_read if missing
        if (!Schema::hasColumn('contacts', 'is_read')) {
            Schema::table('contacts', function (Blueprint $table) {
                $table->boolean('is_read')->default(false)->after('message');
            });
        }
    }

    public function down(): void
    {
        $columns = [
            'phone',
            'subject',
            'message',
            'is_read',
        ];

        foreach ($columns as $column) {
            if (Schema::hasColumn('contacts', $column)) {
                Schema::table('contacts', function (Blueprint $table) use ($column) {
                    $table->dropColumn($column);
                });
            }
        }
    }
};