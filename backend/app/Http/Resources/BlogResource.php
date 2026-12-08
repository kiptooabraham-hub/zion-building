<?php

namespace App\Http\Resources;

use Illuminate\Support\Facades\Storage;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BlogResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [

            'id' => $this->id,

            'category_id' => $this->category_id,

            'category' => $this->category?->name,

            'title' => $this->title,

            'slug' => $this->slug,

            'cover_image' => $this->cover_image
                ? Storage::disk('public')->url($this->cover_image)
                : null,

            'author' => $this->author,

            'content' => $this->content,

            'meta_title' => $this->meta_title,

            'meta_description' => $this->meta_description,

            'status' => $this->status,

            'featured' => $this->featured,

            'created_at' => $this->created_at,

        ];
    }
}