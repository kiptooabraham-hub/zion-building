<?php

namespace App\Repositories;

use App\Models\Service;

class ServiceRepository
{
    public function all()
    {
        return Service::latest()->paginate(10);
    }

    public function create(array $data)
    {
        return Service::create($data);
    }

    public function update(Service $service, array $data)
    {
        $service->update($data);

        return $service;
    }

    public function delete(Service $service)
    {
        return $service->delete();
    }
}