<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProjectImageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'project_id' => 'required|exists:projects,id',
            'caption' => 'nullable|string|max:255',
            'display_order' => 'nullable|integer|min:0',
        ];

        if ($this->isMethod('post')) {
            $rules['image'] = 'required|image|mimes:jpg,jpeg,png,webp|max:4096';
        } else {
            $rules['image'] = 'sometimes|image|mimes:jpg,jpeg,png,webp|max:4096';
        }

        return $rules;
    }
}