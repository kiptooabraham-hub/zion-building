<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ServiceRequest;
use App\Http\Resources\ServiceResource;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ServiceController extends Controller
{
    /**
     * List services.
     *
     * Public requests return active services only.
     * Admin requests can pass include_inactive=1 to include
     * inactive services for management.
     */
    public function index(Request $request)
    {
        $query = Service::query();

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */
        if ($request->filled('search')) {
            $search = trim($request->search);

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('short_description', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%");
            });
        }

        /*
        |--------------------------------------------------------------------------
        | Active / Inactive Services
        |--------------------------------------------------------------------------
        |
        | By default, only active services are returned.
        |
        | The admin dashboard can request:
        |
        | ?include_inactive=1
        |
        | to manage inactive services as well.
        |
        */
        if (!$request->boolean('include_inactive')) {
            $query->where('is_active', true);
        }

        /*
        |--------------------------------------------------------------------------
        | Ordering
        |--------------------------------------------------------------------------
        */
        $services = $query
            ->orderBy('display_order')
            ->orderByDesc('created_at')
            ->get();

        return ServiceResource::collection($services);
    }

    /**
     * Create a new service.
     */
    public function store(ServiceRequest $request)
    {
        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Generate slug
        |--------------------------------------------------------------------------
        */
        $data['slug'] = $this->generateUniqueSlug($data['title']);

        /*
        |--------------------------------------------------------------------------
        | Upload image
        |--------------------------------------------------------------------------
        */
        if ($request->hasFile('image')) {
            $data['image'] = $request
                ->file('image')
                ->store('services', 'public');
        }

        /*
        |--------------------------------------------------------------------------
        | Defaults
        |--------------------------------------------------------------------------
        */
        $data['featured'] = $request->boolean('featured', false);
        $data['is_active'] = $request->boolean('is_active', true);
        $data['display_order'] = $data['display_order'] ?? 0;

        /*
        |--------------------------------------------------------------------------
        | Create
        |--------------------------------------------------------------------------
        */
        $service = Service::create($data);

        return new ServiceResource(
            $service->fresh()
        );
    }

    /**
     * Show a single service.
     */
    public function show(Service $service)
    {
        return new ServiceResource(
            $service->fresh()
        );
    }

    /**
     * Update an existing service.
     */
    public function update(
        ServiceRequest $request,
        Service $service
    ) {
        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Generate slug
        |--------------------------------------------------------------------------
        |
        | Keep the current service's ID excluded when checking
        | for duplicate slugs.
        |
        */
        $data['slug'] = $this->generateUniqueSlug(
            $data['title'],
            $service->id
        );

        /*
        |--------------------------------------------------------------------------
        | Replace image if a new image was uploaded
        |--------------------------------------------------------------------------
        */
        if ($request->hasFile('image')) {
            if ($service->image) {
                Storage::disk('public')->delete(
                    $service->image
                );
            }

            $data['image'] = $request
                ->file('image')
                ->store('services', 'public');
        }

        /*
        |--------------------------------------------------------------------------
        | Boolean values
        |--------------------------------------------------------------------------
        */
        $data['featured'] = $request->boolean('featured');

        $data['is_active'] = $request->boolean('is_active');

        $data['display_order'] =
            $data['display_order'] ?? $service->display_order ?? 0;

        /*
        |--------------------------------------------------------------------------
        | Update
        |--------------------------------------------------------------------------
        */
        $service->update($data);

        return new ServiceResource(
            $service->fresh()
        );
    }

    /**
     * Soft delete a service.
     */
    public function destroy(Service $service)
    {
        $service->delete();

        return response()->json([
            'success' => true,
            'message' => 'Service deleted successfully.',
        ]);
    }

    /**
     * Restore a soft-deleted service.
     */
    public function restore($id)
    {
        $service = Service::onlyTrashed()
            ->findOrFail($id);

        $service->restore();

        return response()->json([
            'success' => true,
            'message' => 'Service restored successfully.',
            'data' => new ServiceResource(
                $service->fresh()
            ),
        ]);
    }

    /**
     * Permanently delete a service.
     */
    public function forceDelete($id)
    {
        $service = Service::onlyTrashed()
            ->findOrFail($id);

        /*
        |--------------------------------------------------------------------------
        | Delete associated image
        |--------------------------------------------------------------------------
        */
        if ($service->image) {
            Storage::disk('public')->delete(
                $service->image
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Permanently delete database record
        |--------------------------------------------------------------------------
        */
        $service->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'Service permanently deleted.',
        ]);
    }

    /**
     * Generate a unique service slug.
     *
     * Example:
     *
     * Building Construction
     * building-construction
     *
     * If that slug already exists:
     *
     * building-construction-2
     * building-construction-3
     */
    private function generateUniqueSlug(
        string $title,
        ?int $ignoreId = null
    ): string {
        $baseSlug = Str::slug($title);

        /*
        |--------------------------------------------------------------------------
        | Fallback if title produces an empty slug
        |--------------------------------------------------------------------------
        */
        if ($baseSlug === '') {
            $baseSlug = 'service';
        }

        $slug = $baseSlug;
        $counter = 2;

        while (
            Service::withTrashed()
                ->where('slug', $slug)
                ->when(
                    $ignoreId,
                    fn ($query) =>
                        $query->where('id', '!=', $ignoreId)
                )
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}