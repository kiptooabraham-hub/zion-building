<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Blog extends Model
{
    protected $fillable = [

        'category_id',

        'title',

        'slug',

        'cover_image',

        'author',

        'content',

        'meta_title',

        'meta_description',

        'status',

        'featured',

    ];

    protected $casts = [

        'featured'=>'boolean',

    ];

    public function category()
    {
        return $this->belongsTo(
            BlogCategory::class
        );
    }
    public function getRouteKeyName()
{
    return 'slug';
}
}