<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SettingRequest;
use App\Http\Resources\SettingResource;
use App\Models\Setting;
use Illuminate\Support\Facades\Storage;

class SettingController extends Controller
{
    /**
     * Get website settings.
     */
    public function show()
    {
        $settings = Setting::firstOrCreate(
            [],
            [
                'company_name' => 'Zion Building & Plumbing Technology',
                'active' => true,
            ]
        );

        return new SettingResource($settings);
    }

    /**
     * Update website settings.
     */
    public function update(SettingRequest $request)
    {
        $settings = Setting::firstOrCreate(
            [],
            [
                'company_name' => 'Zion Building & Plumbing Technology',
                'active' => true,
            ]
        );

        $data = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Image fields
        |--------------------------------------------------------------------------
        */

        $imageFields = [
            'logo',
            'favicon',
            'hero_image',
            'footer_logo',
        ];

        foreach ($imageFields as $imageField) {

            if ($request->hasFile($imageField)) {

                // Delete old image
                if (!empty($settings->{$imageField})) {
                    Storage::disk('public')->delete(
                        $settings->{$imageField}
                    );
                }

                // Store new image
                $data[$imageField] = $request
                    ->file($imageField)
                    ->store('settings', 'public');
            }
        }

        /*
        |--------------------------------------------------------------------------
        | Update settings
        |--------------------------------------------------------------------------
        */

        $settings->update($data);

        return new SettingResource(
            $settings->fresh()
        );
    }
}