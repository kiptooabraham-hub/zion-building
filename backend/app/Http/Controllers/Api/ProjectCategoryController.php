<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProjectCategory;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProjectCategoryController extends Controller
{
    use ApiResponse;

    /**
     * Display all project categories.
     */
    public function index(Request $request)
    {
        $query = ProjectCategory::query()
            ->withCount('projects');

        if ($request->filled('search')) {
            $search = trim($request->input('search'));

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $categories = $query
            ->orderBy('name')
            ->get();

        return $this->success(
            $categories,
            'Project categories retrieved successfully.'
        );
    }

    /**
     * Store a new project category.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:project_categories,name',
            ],
            'description' => [
                'nullable',
                'string',
            ],
        ]);

        $validated['slug'] = $this->generateUniqueSlug(
            $validated['name']
        );

        $category = ProjectCategory::create($validated);

        $category->loadCount('projects');

        return $this->success(
            $category,
            'Project category created successfully.',
            201
        );
    }

    /**
     * Display a specific category.
     */
    public function show(ProjectCategory $projectCategory)
    {
        $projectCategory->loadCount('projects');

        return $this->success(
            $projectCategory,
            'Project category retrieved successfully.'
        );
    }

    /**
     * Update a project category.
     */
    public function update(
        Request $request,
        ProjectCategory $projectCategory
    ) {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'unique:project_categories,name,' . $projectCategory->id,
            ],
            'description' => [
                'nullable',
                'string',
            ],
        ]);

        $validated['slug'] = $this->generateUniqueSlug(
            $validated['name'],
            $projectCategory->id
        );

        $projectCategory->update($validated);

        $projectCategory->refresh();

        $projectCategory->loadCount('projects');

        return $this->success(
            $projectCategory,
            'Project category updated successfully.'
        );
    }

    /**
     * Delete a project category.
     */
    public function destroy(ProjectCategory $projectCategory)
    {
        if ($projectCategory->projects()->exists()) {
            return $this->error(
                'This category cannot be deleted because it is assigned to one or more projects.',
                422
            );
        }

        $projectCategory->delete();

        return $this->success(
            null,
            'Project category deleted successfully.'
        );
    }

    /**
     * Generate a unique slug.
     */
    private function generateUniqueSlug(
        string $name,
        ?int $ignoreCategoryId = null
    ): string {
        $baseSlug = Str::slug($name);

        if ($baseSlug === '') {
            $baseSlug = 'category';
        }

        $slug = $baseSlug;
        $counter = 1;

        while (
            ProjectCategory::query()
                ->where('slug', $slug)
                ->when(
                    $ignoreCategoryId,
                    fn ($query) => $query->where(
                        'id',
                        '!=',
                        $ignoreCategoryId
                    )
                )
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}