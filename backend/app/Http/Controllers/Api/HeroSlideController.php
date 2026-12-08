<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\HeroSlideRequest;
use App\Http\Resources\HeroSlideResource;
use App\Models\HeroSlide;
use App\Services\ImageService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class HeroSlideController extends Controller
{
    public function __construct(
        protected ImageService $imageService
    ) {
    }

    /**
     * Public slider.
     */
    public function index(Request $request)
    {
        $query = HeroSlide::query()
            ->active()
            ->ordered();

        if ($request->boolean('featured')) {
            $query->where('featured', true);
        }

        return HeroSlideResource::collection(
            $query->get()
        );
    }

    /**
     * Admin list.
     */
    public function adminIndex(Request $request)
    {
        $query = HeroSlide::query()
            ->ordered();

        if ($request->filled('search')) {
            $search = $request->input('search');

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('subtitle', 'like', "%{$search}%");
            });
        }

        if ($request->has('is_active')) {
            $query->where(
                'is_active',
                $request->boolean('is_active')
            );
        }

        return HeroSlideResource::collection(
            $query->get()
        );
    }

    public function store(HeroSlideRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $this->imageService->upload(
                $request->file('image'),
                'hero-slides'
            );
        }

        $slide = HeroSlide::create($data);

        return (new HeroSlideResource($slide))
            ->response()
            ->setStatusCode(201);
    }

    public function show(HeroSlide $heroSlide)
    {
        return new HeroSlideResource($heroSlide);
    }

    public function update(
        HeroSlideRequest $request,
        HeroSlide $heroSlide
    ) {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $oldImage = $heroSlide->image;

            $data['image'] = $this->imageService->upload(
                $request->file('image'),
                'hero-slides'
            );

            $heroSlide->update($data);

            $this->imageService->delete($oldImage);
        } else {
            $heroSlide->update($data);
        }

        return new HeroSlideResource(
            $heroSlide->fresh()
        );
    }

    public function destroy(HeroSlide $heroSlide): JsonResponse
    {
        $image = $heroSlide->image;

        $heroSlide->delete();

        $this->imageService->delete($image);

        return response()->json([
            'message' => 'Hero slide deleted successfully.',
        ]);
    }
    public function reorder(Request $request): JsonResponse
{
    $validated = $request->validate([
        'slides' => ['required', 'array', 'min:1'],
        'slides.*.id' => ['required', 'integer', 'exists:hero_slides,id'],
        'slides.*.display_order' => ['required', 'integer', 'min:0'],
    ]);

    foreach ($validated['slides'] as $slide) {
        HeroSlide::where('id', $slide['id'])
            ->update([
                'display_order' => $slide['display_order'],
            ]);
    }

    return response()->json([
        'message' => 'Hero slide order updated successfully.',
    ]);
}
}