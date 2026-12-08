<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines which cross-origin requests may access
    | your application.
    |
    */

    /*
    |--------------------------------------------------------------------------
    | Allowed Paths
    |--------------------------------------------------------------------------
    */

    'paths' => [
        'api/*',
        'sanctum/csrf-cookie',
    ],

    /*
    |--------------------------------------------------------------------------
    | Allowed Methods
    |--------------------------------------------------------------------------
    */

    'allowed_methods' => [
        '*',
    ],

    /*
    |--------------------------------------------------------------------------
    | Allowed Origins
    |--------------------------------------------------------------------------
    |
    | Vite is currently running on port 5176.
    | We also keep the other development ports already used by the project.
    |
    */

    'allowed_origins' => array_values(array_filter([
        'http://localhost:5176',
        'http://127.0.0.1:5176',

        'http://localhost:5173',
        'http://127.0.0.1:5173',

        'http://localhost:5174',
        'http://127.0.0.1:5174',

        'http://localhost:5188',
        'http://127.0.0.1:5188',

        env('FRONTEND_URL'),
    ])),

    /*
    |--------------------------------------------------------------------------
    | Allowed Origin Patterns
    |--------------------------------------------------------------------------
    */

    'allowed_origins_patterns' => [],

    /*
    |--------------------------------------------------------------------------
    | Allowed Headers
    |--------------------------------------------------------------------------
    */

    'allowed_headers' => [
        '*',
    ],

    /*
    |--------------------------------------------------------------------------
    | Exposed Headers
    |--------------------------------------------------------------------------
    */

    'exposed_headers' => [],

    /*
    |--------------------------------------------------------------------------
    | Max Age
    |--------------------------------------------------------------------------
    |
    | 0 means browsers should not cache the CORS preflight response.
    |
    */

    'max_age' => 0,

    /*
    |--------------------------------------------------------------------------
    | Supports Credentials
    |--------------------------------------------------------------------------
    |
    | Keep this enabled because authenticated API requests use
    | Authorization headers and may later use authenticated cookies.
    |
    */

    'supports_credentials' => true,

];