<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Remove the budget field from quote requests.
     */
    public function up(): void
    {
        if (Schema::hasColumn('quotes', 'budget')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->dropColumn('budget');
            });
        }
    }

    /**
     * Restore the budget field if this migration is rolled back.
     */
    public function down(): void
    {
        if (!Schema::hasColumn('quotes', 'budget')) {
            Schema::table('quotes', function (Blueprint $table) {
                $table->decimal('budget', 12, 2)
                    ->nullable()
                    ->after('location');
            });
        }
    }
};
