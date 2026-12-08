<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Http\Resources\ServiceResource;

class ServiceController extends Controller
{
    /**
     * Display all active services.
     */
    public function index()
    {
        $services = Service::where('active', true)
            ->orderBy('display_order')
            ->get();

        return ServiceResource::collection($services);
    }

    /**
     * Display a single service.
     */
    public function show(Service $service)
    {
        return new ServiceResource($service);
    }
}