<?php

namespace App\Http\Resources;

use Illuminate\Support\Facades\Storage;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ServiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [

            'id' => $this->id,

            'title' => $this->title,

            'slug' => $this->slug,

            'icon' => $this->icon,

            'image' => $this->image
                ? Storage::disk('public')->url($this->image)
                : null,

            'short_description' => $this->short_description,

            'description' => $this->description,

            'featured' => $this->featured,

            'is_active' => $this->is_active,

            'display_order' => $this->display_order,

            'created_at' => $this->created_at,

            'updated_at' => $this->updated_at

        ];
    }
}