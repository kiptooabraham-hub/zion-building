<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Repair the existing quotes table.
     */
    public function up(): void
    {
        if (!Schema::hasColumn('quotes', 'name')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->string('name')->after('id');
            });
        }

        if (!Schema::hasColumn('quotes', 'email')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->string('email')->after('name');
            });
        }

        if (!Schema::hasColumn('quotes', 'phone')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->string('phone')->after('email');
            });
        }

        if (!Schema::hasColumn('quotes', 'service')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->string('service')->after('phone');
            });
        }

        if (!Schema::hasColumn('quotes', 'location')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->string('location')->after('service');
            });
        }

        if (!Schema::hasColumn('quotes', 'budget')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->decimal('budget', 12, 2)
                    ->nullable()
                    ->after('location');
            });
        }

        if (!Schema::hasColumn('quotes', 'description')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->text('description')->after('budget');
            });
        }

        if (!Schema::hasColumn('quotes', 'status')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->enum('status', [
                    'Pending',
                    'Contacted',
                    'Approved',
                    'Completed',
                    'Rejected',
                ])
                ->default('Pending')
                ->after('description');
            });
        }
    }

    /**
     * Reverse the repair.
     */
    public function down(): void
    {
        $columns = [
            'name',
            'email',
            'phone',
            'service',
            'location',
            'budget',
            'description',
            'status',
        ];

        foreach ($columns as $column) {
            if (Schema::hasColumn('quotes', $column)) {
                Schema::table('quotes', function (Blueprint $table) use ($column) {
                    $table->dropColumn($column);
                });
            }
        }
    }
};