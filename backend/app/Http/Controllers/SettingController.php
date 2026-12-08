<?php

namespace App\Http\Controllers;

use App\Http\Requests\SettingRequest;
use App\Http\Resources\SettingResource;
use App\Models\Setting;
use Illuminate\Support\Facades\Storage;

class SettingController extends Controller
{
    /**
     * Display website settings.
     */
    public function show()
    {
        $settings = Setting::first();

        if (!$settings) {
            $settings = Setting::create([
                'company_name' => 'Zion Building & Plumbing Technology',
                'active' => true,
            ]);
        }

        return new SettingResource($settings);
    }

    /**
     * Update website settings.
     */
    public function update(SettingRequest $request)
    {
        $settings = Setting::first();

        if (!$settings) {
            $settings = Setting::create([
                'company_name' => 'Zion Building & Plumbing Technology',
                'active' => true,
            ]);
        }

        $data = $request->validated();

        $imageFields = [
            'logo',
            'favicon',
            'hero_image',
            'footer_logo',
        ];

        foreach ($imageFields as $imageField) {
            if ($request->hasFile($imageField)) {

                if ($settings->$imageField) {
                    Storage::disk('public')->delete(
                        $settings->$imageField
                    );
                }

                $data[$imageField] = $request
                    ->file($imageField)
                    ->store('settings', 'public');
            }
        }

        $settings->update($data);

        return new SettingResource($settings->fresh());
    }
}
