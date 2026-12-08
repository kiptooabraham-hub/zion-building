<?php

namespace App\Services;

use App\Repositories\ServiceRepository;
use Illuminate\Support\Str;

class ServiceService extends BaseService
{
    public function __construct(
        protected ServiceRepository $repository
    ) {}

    public function create(array $data)
    {
        $data['slug'] = Str::slug($data['title']);

        return $this->repository->create($data);
    }

    public function all()
    {
        return $this->repository->all();
    }
}