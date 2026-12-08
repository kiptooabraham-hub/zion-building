<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\TestimonialRequest;
use App\Http\Resources\TestimonialResource;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TestimonialController extends Controller
{
    /**
     * Display all active testimonials.
     *
     * GET /api/testimonials
     */
    public function index(Request $request)
    {
        $query = Testimonial::query()
            ->where('is_active', true);

        // Filter featured testimonials if requested.
        if ($request->boolean('featured')) {
            $query->where('featured', true);
        }

        // Optional search.
        if ($request->filled('search')) {
            $search = $request->input('search');

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('company', 'like', "%{$search}%")
                    ->orWhere('position', 'like', "%{$search}%")
                    ->orWhere('testimonial', 'like', "%{$search}%");
            });
        }

        $testimonials = $query
            ->latest()
            ->paginate(10);

        return TestimonialResource::collection($testimonials);
    }

    /**
     * Display featured testimonials for the homepage.
     *
     * GET /api/testimonials/featured
     */
    public function featured()
    {
        $testimonials = Testimonial::query()
            ->where('is_active', true)
            ->where('featured', true)
            ->latest()
            ->take(6)
            ->get();

        return TestimonialResource::collection($testimonials);
    }

    /**
     * Store a new testimonial.
     *
     * POST /api/testimonials
     */
    public function store(TestimonialRequest $request)
    {
        $data = $request->validated();

        /*
         * Normalize boolean values.
         */
        $data['featured'] = $request->boolean('featured');
        $data['is_active'] = $request->boolean('is_active');

        /*
         * Upload testimonial photo.
         */
        if ($request->hasFile('photo')) {
            $data['photo'] = $request
                ->file('photo')
                ->store('testimonials', 'public');
        }

        $testimonial = Testimonial::create($data);

        return (new TestimonialResource($testimonial))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display one testimonial.
     *
     * GET /api/testimonials/{testimonial}
     */
    public function show(Testimonial $testimonial)
    {
        return new TestimonialResource($testimonial);
    }

    /**
     * Update an existing testimonial.
     *
     * PUT/PATCH /api/testimonials/{testimonial}
     */
    public function update(
        TestimonialRequest $request,
        Testimonial $testimonial
    ) {
        $data = $request->validated();

        /*
         * Normalize boolean values only when they are
         * actually supplied in the request.
         */
        if ($request->has('featured')) {
            $data['featured'] = $request->boolean('featured');
        }

        if ($request->has('is_active')) {
            $data['is_active'] = $request->boolean('is_active');
        }

        /*
         * Replace photo if a new one was uploaded.
         */
        if ($request->hasFile('photo')) {

            if (
                $testimonial->photo &&
                Storage::disk('public')->exists($testimonial->photo)
            ) {
                Storage::disk('public')->delete(
                    $testimonial->photo
                );
            }

            $data['photo'] = $request
                ->file('photo')
                ->store('testimonials', 'public');
        }

        $testimonial->update($data);

        /*
         * Refresh model so the resource contains
         * the latest database values.
         */
        $testimonial->refresh();

        return new TestimonialResource($testimonial);
    }

    /**
     * Delete a testimonial.
     *
     * DELETE /api/testimonials/{testimonial}
     */
    public function destroy(Testimonial $testimonial): JsonResponse
    {
        /*
         * Delete stored photo first.
         */
        if (
            $testimonial->photo &&
            Storage::disk('public')->exists($testimonial->photo)
        ) {
            Storage::disk('public')->delete(
                $testimonial->photo
            );
        }

        /*
         * Delete testimonial record.
         */
        $testimonial->delete();

        return response()->json([
            'success' => true,
            'message' => 'Testimonial deleted successfully.',
        ]);
    }
}