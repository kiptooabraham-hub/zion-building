<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TestimonialRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [

            'name' => 'required|string|max:255',

            'company' => 'nullable|string|max:255',

            'position' => 'nullable|string|max:255',

            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',

            'testimonial' => 'required|string',

            'rating' => 'required|integer|min:1|max:5',

            'featured' => 'nullable|boolean',

            'is_active' => 'nullable|boolean',

        ];
    }
}