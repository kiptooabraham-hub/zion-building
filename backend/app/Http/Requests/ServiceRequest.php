<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [

            'title' => 'required|max:255',

            'short_description' => 'required|max:500',

            'description' => 'required',

            'icon' => 'nullable|string',

            'image' => 'nullable|image|max:4096',

            'featured' => 'boolean',

            'is_active' => 'boolean',

            'display_order' => 'integer|min:0',

        ];
    }
}