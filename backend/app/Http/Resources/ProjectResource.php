<?php

namespace App\Http\Resources;

use Illuminate\Support\Facades\Storage;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'category' => $this->category?->name,

            'title' => $this->title,

            'slug' => $this->slug,

            'client_name' => $this->client_name,

            'location' => $this->location,

            'short_description' => $this->short_description,

            'description' => $this->description,

            'cover_image' => $this->cover_image,

            'cover_image_url' => $this->cover_image
                ? Storage::disk('public')->url($this->cover_image)
                : null,

            'status' => $this->status,

            'featured' => (bool) $this->featured,

            'start_date' => $this->start_date,

            'completion_date' => $this->completion_date,

            'images' => $this->whenLoaded(
                'images',
                fn () => ProjectImageResource::collection(
                    $this->images
                )
            ),

            'created_at' => $this->created_at,

            'updated_at' => $this->updated_at,
        ];
    }
}