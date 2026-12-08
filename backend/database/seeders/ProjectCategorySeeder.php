<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ProjectCategory;
use Illuminate\Support\Str;

class ProjectCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Building Construction',
            'Plumbing Installation',
            'Renovation',
            'Water Supply Systems',
            'Drainage Systems',
            'Borehole Installation',
            'Water Tank Installation',
            'Engineering Services',
        ];

        foreach ($categories as $category) {
            ProjectCategory::firstOrCreate([
                'slug' => Str::slug($category)
            ], [
                'name' => $category,
                'description' => $category
            ]);
        }
    }
}