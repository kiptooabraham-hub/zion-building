<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HeroSlideResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'title' => $this->title,
            'subtitle' => $this->subtitle,

            'image' => $this->image,
            'image_url' => $this->image_url,

            'primary_button' => $this->primary_button,
            'primary_link' => $this->primary_link,

            'secondary_button' => $this->secondary_button,
            'secondary_link' => $this->secondary_link,

            'featured' => (bool) $this->featured,
            'is_active' => (bool) $this->is_active,

            'display_order' => $this->display_order,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}