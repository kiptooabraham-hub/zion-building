<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('quotes', function (Blueprint $table) {

        $table->id();

        $table->string('name');

        $table->string('email');

        $table->string('phone');

        $table->string('service');

        $table->string('location');

        $table->decimal('budget',12,2)->nullable();

        $table->text('description');

        $table->enum('status',[

            'Pending',

            'Contacted',

            'Approved',

            'Completed',

            'Rejected',

        ])->default('Pending');

        $table->timestamps();

    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quotes');
    }
};
