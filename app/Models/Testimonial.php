<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'author_name',
        'author_avatar',
        'content',
        'review_date',
        'is_published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'review_date' => 'date',
            'is_published' => 'boolean',
        ];
    }
}
