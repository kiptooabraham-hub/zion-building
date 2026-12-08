<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BlogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [

            'category_id' => 'nullable|exists:blog_categories,id',

            'title' => 'required|string|max:255',

            'cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',

            'author' => 'nullable|string|max:255',

            'content' => 'required|string',

            'meta_title' => 'nullable|string|max:255',

            'meta_description' => 'nullable|string|max:500',

            'status' => 'required|in:Draft,Published',

            'featured' => 'nullable|boolean',

        ];
    }
}