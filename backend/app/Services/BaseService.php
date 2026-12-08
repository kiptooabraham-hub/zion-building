<?php

namespace App\Services;

class BaseService
{
    protected function success($data = null, $message = 'Success')
    {
        return [
            'success' => true,
            'message' => $message,
            'data' => $data
        ];
    }

    protected function error($message = 'Something went wrong')
    {
        return [
            'success' => false,
            'message' => $message
        ];
    }
}