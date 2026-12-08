<?php

namespace App\Http\Resources;

use Illuminate\Support\Facades\Storage;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TestimonialResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'name' => $this->name,

            'company' => $this->company,

            'position' => $this->position,

            'testimonial' => $this->testimonial,

            'rating' => $this->rating,

            'featured' => (bool) $this->featured,

            'is_active' => (bool) $this->is_active,

            'photo' => $this->photo,

            'photo_url' => $this->photo
                ? Storage::disk('public')->url($this->photo)
                : null,

            'created_at' => $this->created_at,

            'updated_at' => $this->updated_at,
        ];
    }
}