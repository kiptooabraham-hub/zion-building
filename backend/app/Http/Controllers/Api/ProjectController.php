<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use App\Services\ImageService;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    use ApiResponse;

    public function __construct(
        protected ImageService $imageService
    ) {
    }

    /**
     * Display a listing of projects.
     *
     * Supported query parameters:
     *
     * ?search=school
     * ?category_id=1
     * ?status=Completed
     * ?featured=1
     * ?sort=latest
     * ?sort=oldest
     * ?sort=title
     * ?sort=featured
     * ?per_page=20
     */
    public function index(Request $request)
    {
        $query = Project::query()
            ->with([
                'category',
                'images',
            ]);

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        |
        | Search across:
        | - title
        | - client name
        | - location
        | - short description
        | - full description
        |
        */
        if ($request->filled('search')) {
            $search = trim($request->input('search'));

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('client_name', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%")
                    ->orWhere('short_description', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        /*
        |--------------------------------------------------------------------------
        | Filter by Category
        |--------------------------------------------------------------------------
        |
        | Example:
        | /api/projects?category_id=2
        |
        */
        if ($request->filled('category_id')) {
            $query->where(
                'category_id',
                $request->input('category_id')
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Filter by Status
        |--------------------------------------------------------------------------
        |
        | Allowed values:
        | Upcoming
        | Ongoing
        | Completed
        |
        */
        if ($request->filled('status')) {
            $query->where(
                'status',
                $request->input('status')
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Filter Featured Projects
        |--------------------------------------------------------------------------
        |
        | Example:
        | /api/projects?featured=1
        |
        */
        if ($request->has('featured')) {
            $featured = filter_var(
                $request->input('featured'),
                FILTER_VALIDATE_BOOLEAN,
                FILTER_NULL_ON_FAILURE
            );

            if ($featured !== null) {
                $query->where('featured', $featured);
            }
        }

        /*
        |--------------------------------------------------------------------------
        | Sorting
        |--------------------------------------------------------------------------
        |
        | Supported:
        | latest
        | oldest
        | title
        | featured
        |
        */
        switch ($request->input('sort', 'latest')) {
            case 'oldest':
                $query->oldest();
                break;

            case 'title':
                $query->orderBy('title', 'asc');
                break;

            case 'featured':
                $query->orderByDesc('featured')
                    ->latest();
                break;

            case 'latest':
            default:
                $query->latest();
                break;
        }

        /*
        |--------------------------------------------------------------------------
        | Pagination
        |--------------------------------------------------------------------------
        |
        | Default: 10
        | Maximum: 50
        |
        */
        $perPage = (int) $request->input('per_page', 10);

        $perPage = min(
            max($perPage, 1),
            50
        );

        $projects = $query->paginate($perPage);

        return $this->success(
            ProjectResource::collection($projects),
            'Projects retrieved successfully.'
        );
    }

    /**
     * Store a newly created project.
     */
    public function store(ProjectRequest $request)
    {
        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Generate unique slug
        |--------------------------------------------------------------------------
        */
        $data['slug'] = $this->generateUniqueSlug(
            $data['title']
        );

        /*
        |--------------------------------------------------------------------------
        | Upload cover image
        |--------------------------------------------------------------------------
        */
        if ($request->hasFile('cover_image')) {
            $data['cover_image'] = $this->imageService->upload(
                $request->file('cover_image'),
                'projects'
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Create project
        |--------------------------------------------------------------------------
        */
        $project = Project::create($data);

        /*
        |--------------------------------------------------------------------------
        | Load relationships for response
        |--------------------------------------------------------------------------
        */
        $project->load([
            'category',
            'images',
        ]);

        return $this->success(
            new ProjectResource($project),
            'Project created successfully.',
            201
        );
    }

    /**
     * Display the specified project.
     */
    public function show(Project $project)
    {
        $project->load([
            'category',
            'images',
        ]);

        return $this->success(
            new ProjectResource($project),
            'Project retrieved successfully.'
        );
    }

    /**
     * Update the specified project.
     */
    public function update(
        ProjectRequest $request,
        Project $project
    ) {
        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Generate unique slug
        |--------------------------------------------------------------------------
        |
        | Exclude the current project so its own slug does not conflict.
        |
        */
        $data['slug'] = $this->generateUniqueSlug(
            $data['title'],
            $project->id
        );

        /*
        |--------------------------------------------------------------------------
        | Replace cover image if a new one was uploaded
        |--------------------------------------------------------------------------
        */
        if ($request->hasFile('cover_image')) {

            if ($project->cover_image) {
                $this->imageService->delete(
                    $project->cover_image
                );
            }

            $data['cover_image'] = $this->imageService->upload(
                $request->file('cover_image'),
                'projects'
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Update project
        |--------------------------------------------------------------------------
        */
        $project->update($data);

        /*
        |--------------------------------------------------------------------------
        | Reload relationships
        |--------------------------------------------------------------------------
        */
        $project->refresh();

        $project->load([
            'category',
            'images',
        ]);

        return $this->success(
            new ProjectResource($project),
            'Project updated successfully.'
        );
    }

    /**
     * Remove the specified project.
     */
    public function destroy(Project $project)
    {
        /*
        |--------------------------------------------------------------------------
        | Delete cover image from storage
        |--------------------------------------------------------------------------
        */
        if ($project->cover_image) {
            $this->imageService->delete(
                $project->cover_image
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Delete project
        |--------------------------------------------------------------------------
        |
        | The project uses SoftDeletes, so this will move it into
        | the deleted state instead of permanently removing it.
        |
        */
        $project->delete();

        return $this->success(
            null,
            'Project deleted successfully.'
        );
    }

    /**
     * Generate a unique project slug.
     *
     * Example:
     * "Modern School Construction"
     *
     * becomes:
     * "modern-school-construction"
     *
     * If that slug already exists:
     * "modern-school-construction-1"
     */
    private function generateUniqueSlug(
        string $title,
        ?int $ignoreProjectId = null
    ): string {
        $baseSlug = Str::slug($title);

        if ($baseSlug === '') {
            $baseSlug = 'project';
        }

        $slug = $baseSlug;
        $counter = 1;

        while (
            Project::withTrashed()
                ->where('slug', $slug)
                ->when(
                    $ignoreProjectId,
                    fn ($query) => $query->where(
                        'id',
                        '!=',
                        $ignoreProjectId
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