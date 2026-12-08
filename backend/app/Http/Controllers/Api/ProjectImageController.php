<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProjectImageRequest;
use App\Http\Resources\ProjectImageResource;
use App\Models\ProjectImage;
use App\Services\ImageService;
use App\Traits\ApiResponse;

class ProjectImageController extends Controller
{
    use ApiResponse;

    public function __construct(
        protected ImageService $imageService
    ) {}

    /**
     * Display all images.
     */
    public function index()
    {
        $images = ProjectImage::with('project')
            ->orderBy('display_order')
            ->paginate(20);

        return $this->success(
            ProjectImageResource::collection($images),
            'Project images retrieved successfully.'
        );
    }

    /**
     * Upload image.
     */
    public function store(ProjectImageRequest $request)
    {
        $data = $request->validated();

        $data['image'] = $this->imageService->upload(
            $request->file('image'),
            'projects/gallery'
        );

        $image = ProjectImage::create($data);

        return $this->success(
            new ProjectImageResource($image),
            'Image uploaded successfully.',
            201
        );
    }

    /**
     * Show image.
     */
    public function show(ProjectImage $projectImage)
    {
        return $this->success(
            new ProjectImageResource($projectImage),
            'Image retrieved successfully.'
        );
    }

    /**
     * Update caption/order.
     */
    public function update(
        ProjectImageRequest $request,
        ProjectImage $projectImage
    ) {
        $data = $request->validated();

        if ($request->hasFile('image')) {

            $this->imageService->delete(
                $projectImage->image
            );

            $data['image'] = $this->imageService->upload(
                $request->file('image'),
                'projects/gallery'
            );
        }

        $projectImage->update($data);

        return $this->success(
            new ProjectImageResource($projectImage),
            'Image updated successfully.'
        );
    }

    /**
     * Delete image.
     */
    public function destroy(ProjectImage $projectImage)
    {
        $this->imageService->delete(
            $projectImage->image
        );

        $projectImage->delete();

        return $this->success(
            null,
            'Image deleted successfully.'
        );
    }
}