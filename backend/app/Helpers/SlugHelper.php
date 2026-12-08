<?php

namespace App\Helpers;

use Illuminate\Support\Str;

class SlugHelper
{
    public static function generate(string $title): string
    {
        return Str::slug($title);
    }
}