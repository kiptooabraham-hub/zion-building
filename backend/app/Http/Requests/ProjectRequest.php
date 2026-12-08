<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'category_id' => 'nullable|exists:project_categories,id',
            'title' => 'required|string|max:255',
            'client_name' => 'nullable|string|max:255',
            'location' => 'required|string|max:255',
            'short_description' => 'required|string|max:500',
            'description' => 'required|string',
            'cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',
            'start_date' => 'nullable|date',
            'completion_date' => 'nullable|date',
            'status' => 'required|in:Upcoming,Ongoing,Completed',
            'featured' => 'nullable|boolean',
        ];
    }
}