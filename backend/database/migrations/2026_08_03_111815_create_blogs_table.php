<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Upgrade the existing blogs table.
     */
    public function up(): void
    {
        Schema::table('blogs', function (Blueprint $table) {

            $table->foreignId('category_id')
                ->nullable()
                ->after('id');

            $table->string('title')
                ->after('category_id');

            $table->string('slug')
                ->unique()
                ->after('title');

            $table->string('cover_image')
                ->nullable()
                ->after('slug');

            $table->string('author')
                ->default('Administrator')
                ->after('cover_image');

            $table->longText('content')
                ->after('author');

            $table->string('meta_title')
                ->nullable()
                ->after('content');

            $table->text('meta_description')
                ->nullable()
                ->after('meta_title');

            $table->enum('status', [
                'Draft',
                'Published',
            ])
                ->default('Draft')
                ->after('meta_description');

            $table->boolean('featured')
                ->default(false)
                ->after('status');
        });
    }

    /**
     * Reverse the upgrade.
     */
    public function down(): void
    {
        Schema::table('blogs', function (Blueprint $table) {

            $table->dropUnique([
                'blogs_slug_unique',
            ]);

            $table->dropColumn([
                'category_id',
                'title',
                'slug',
                'cover_image',
                'author',
                'content',
                'meta_title',
                'meta_description',
                'status',
                'featured',
            ]);
        });
    }
};