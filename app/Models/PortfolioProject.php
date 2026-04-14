<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PortfolioProject extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'subtitle',
        'description',
        'cover_image',
        'cover_focal_x',
        'cover_focal_y',
        'layout_template',
        'theme_background',
        'theme_text',
        'theme_accent',
        'seo_title',
        'seo_description',
        'is_published',
        'published_at',
        'sort_date',
    ];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'published_at' => 'datetime',
            'sort_date' => 'date',
        ];
    }

    public function images(): HasMany
    {
        return $this->hasMany(PortfolioImage::class)->orderBy('sort_order');
    }
}
