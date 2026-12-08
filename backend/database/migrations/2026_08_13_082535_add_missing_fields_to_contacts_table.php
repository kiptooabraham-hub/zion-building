<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Add missing fields to the existing contacts table.
     */
    public function up(): void
    {
        Schema::table('contacts', function (Blueprint $table) {

            if (!Schema::hasColumn('contacts', 'phone')) {
                $table->string('phone')
                    ->nullable()
                    ->after('email');
            }

            if (!Schema::hasColumn('contacts', 'subject')) {
                $table->string('subject')
                    ->nullable()
                    ->after('phone');
            }

            if (!Schema::hasColumn('contacts', 'message')) {
                $table->text('message')
                    ->nullable()
                    ->after('subject');
            }

            if (!Schema::hasColumn('contacts', 'is_read')) {
                $table->boolean('is_read')
                    ->default(false)
                    ->after('message');
            }
        });
    }

    /**
     * Remove only the fields added by this repair migration.
     */
    public function down(): void
    {
        Schema::table('contacts', function (Blueprint $table) {

            foreach ([
                'phone',
                'subject',
                'message',
                'is_read',
            ] as $column) {

                if (Schema::hasColumn('contacts', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};