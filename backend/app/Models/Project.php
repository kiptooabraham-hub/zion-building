<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'category_id',
        'title',
        'slug',
        'client_name',
        'location',
        'short_description',
        'description',
        'cover_image',
        'start_date',
        'completion_date',
        'status',
        'featured',
    ];

    protected $casts = [
        'featured' => 'boolean',
        'start_date' => 'date',
        'completion_date' => 'date',
    ];

    /**
     * Get the category this project belongs to.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(ProjectCategory::class);
    }

    /**
     * Get all images belonging to this project.
     */
    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class)
            ->orderBy('display_order');
    }
}