<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\GalleryBulkRequest;
use App\Http\Requests\GalleryRequest;
use App\Http\Resources\GalleryResource;
use App\Models\Gallery;
use App\Services\ImageService;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    /**
     * Display a paginated list of gallery images.
     */
    public function index(Request $request)
    {
        $query = Gallery::query();

        /*
        |--------------------------------------------------------------------------
        | Active Filter
        |--------------------------------------------------------------------------
        */
        if ($request->boolean('active')) {
            $query->where('is_active', true);
        }

        /*
        |--------------------------------------------------------------------------
        | Featured Filter
        |--------------------------------------------------------------------------
        */
        if ($request->boolean('featured')) {
            $query->where('featured', true);
        }

        /*
        |--------------------------------------------------------------------------
        | Category Filter
        |--------------------------------------------------------------------------
        */
        if ($request->filled('category')) {
            $query->where(
                'category',
                $request->input('category')
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */
        if ($request->filled('search')) {
            $search = trim(
                $request->input('search')
            );

            $query->where(function ($q) use ($search) {
                $q->where(
                    'title',
                    'like',
                    "%{$search}%"
                )
                ->orWhere(
                    'category',
                    'like',
                    "%{$search}%"
                )
                ->orWhere(
                    'description',
                    'like',
                    "%{$search}%"
                );
            });
        }

        /*
        |--------------------------------------------------------------------------
        | Pagination
        |--------------------------------------------------------------------------
        */
        $perPage = min(
            max(
                (int) $request->input('per_page', 24),
                1
            ),
            100
        );

        return GalleryResource::collection(
            $query
                ->latest()
                ->paginate($perPage)
        );
    }

    /**
     * Store a single gallery image.
     */
    public function store(
        GalleryRequest $request,
        ImageService $imageService
    ) {
        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Upload Image
        |--------------------------------------------------------------------------
        */
        if ($request->hasFile('image')) {
            $data['image'] = $imageService->upload(
                $request->file('image'),
                'galleries'
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Default Values
        |--------------------------------------------------------------------------
        */
        $data['is_active'] = $data['is_active'] ?? true;
        $data['featured'] = $data['featured'] ?? false;

        /*
        |--------------------------------------------------------------------------
        | Create Gallery Record
        |--------------------------------------------------------------------------
        */
        $gallery = Gallery::create($data);

        return (new GalleryResource($gallery))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Store multiple gallery images at once.
     */
    public function bulkStore(
        GalleryBulkRequest $request,
        ImageService $imageService
    ) {
        $created = [];
        $uploadedPaths = [];

        try {
            /*
            |--------------------------------------------------------------------------
            | Shared Metadata
            |--------------------------------------------------------------------------
            |
            | These values are applied to every uploaded image.
            |
            */
            $baseData = [
                'title' => $request->input('title'),
                'category' => $request->input('category'),
                'description' => $request->input('description'),
                'featured' => $request->boolean('featured'),
                'is_active' => $request->boolean(
                    'is_active',
                    true
                ),
            ];

            /*
            |--------------------------------------------------------------------------
            | Upload Each Image
            |--------------------------------------------------------------------------
            */
            foreach (
                $request->file('images', [])
                as $file
            ) {
                $path = $imageService->upload(
                    $file,
                    'galleries'
                );

                /*
                |--------------------------------------------------------------------------
                | Keep Track Of Uploaded Files
                |--------------------------------------------------------------------------
                |
                | If something fails later, these files can be
                | removed to prevent orphaned files.
                |
                */
                $uploadedPaths[] = $path;

                /*
                |--------------------------------------------------------------------------
                | Create Database Record
                |--------------------------------------------------------------------------
                */
                $created[] = Gallery::create([
                    ...$baseData,
                    'image' => $path,
                ]);
            }

            /*
            |--------------------------------------------------------------------------
            | Success Response
            |--------------------------------------------------------------------------
            */
            return response()->json([
                'message' => count($created)
                    . ' gallery images uploaded successfully.',

                'data' => GalleryResource::collection(
                    collect($created)
                ),

                'count' => count($created),
            ], 201);

        } catch (\Throwable $exception) {

            /*
            |--------------------------------------------------------------------------
            | Roll Back Uploaded Files
            |--------------------------------------------------------------------------
            */
            foreach ($uploadedPaths as $path) {
                $imageService->delete($path);
            }

            /*
            |--------------------------------------------------------------------------
            | Roll Back Database Records
            |--------------------------------------------------------------------------
            */
            foreach ($created as $gallery) {
                $gallery->delete();
            }

            /*
            |--------------------------------------------------------------------------
            | Log Exception
            |--------------------------------------------------------------------------
            */
            report($exception);

            /*
            |--------------------------------------------------------------------------
            | Error Response
            |--------------------------------------------------------------------------
            */
            return response()->json([
                'message' =>
                    'The gallery upload failed. No images were added.',
            ], 500);
        }
    }

    /**
     * Display a single gallery image.
     */
    public function show(Gallery $gallery)
    {
        return new GalleryResource($gallery);
    }

    /**
     * Update a gallery image.
     */
    public function update(
        GalleryRequest $request,
        Gallery $gallery,
        ImageService $imageService
    ) {
        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Replace Existing Image
        |--------------------------------------------------------------------------
        */
        if ($request->hasFile('image')) {

            /*
            | Delete the old image first.
            */
            $imageService->delete(
                $gallery->image
            );

            /*
            | Upload the new image.
            */
            $data['image'] = $imageService->upload(
                $request->file('image'),
                'galleries'
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Update Gallery
        |--------------------------------------------------------------------------
        */
        $gallery->update($data);

        /*
        |--------------------------------------------------------------------------
        | Return Updated Gallery
        |--------------------------------------------------------------------------
        */
        return new GalleryResource(
            $gallery->fresh()
        );
    }

    /**
     * Delete a gallery image.
     */
    public function destroy(
        Gallery $gallery,
        ImageService $imageService
    ) {
        /*
        |--------------------------------------------------------------------------
        | Delete Physical Image
        |--------------------------------------------------------------------------
        */
        $imageService->delete(
            $gallery->image
        );

        /*
        |--------------------------------------------------------------------------
        | Delete Database Record
        |--------------------------------------------------------------------------
        */
        $gallery->delete();

        /*
        |--------------------------------------------------------------------------
        | Response
        |--------------------------------------------------------------------------
        */
        return response()->json([
            'message' =>
                'Gallery image deleted successfully.',
        ]);
    }
}