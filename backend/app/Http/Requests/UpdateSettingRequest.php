<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSettingRequest extends FormRequest
{
    public function update(UpdateSettingRequest $request)
{
    $setting = Setting::first();

    $setting->update($request->validated());

    return response()->json([
        'success' => true,
        'message' => 'Settings updated successfully.',
        'data' => $setting,
    ]);
}

    public function rules(): array
    {
        return [
            'company_name' => 'required|string|max:255',
            'company_email' => 'required|email',
            'company_phone' => 'required|string|max:30',
            'address' => 'required|string',

            'hero_title' => 'required|string|max:255',
            'hero_subtitle' => 'required|string',

            'logo' => 'nullable|string',
            'hero_image' => 'nullable|string',

            'facebook' => 'nullable|string',
            'instagram' => 'nullable|string',
            'linkedin' => 'nullable|string',
            'twitter' => 'nullable|string',
            'youtube' => 'nullable|string',
        ];
    }
}