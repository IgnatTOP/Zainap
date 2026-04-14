<?php

namespace App\Http\Controllers;

use App\Models\PortfolioProject;
use App\Models\Product;
use App\Models\Service;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Home', [
            'services' => Service::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->limit(3)
                ->get(),
            'projects' => PortfolioProject::query()
                ->where('is_published', true)
                ->latest('sort_date')
                ->limit(2)
                ->get(),
            'testimonials' => Testimonial::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->limit(3)
                ->get(),
            'products' => Product::query()
                ->with('images')
                ->where('is_active', true)
                ->limit(2)
                ->get(),
        ]);
    }
}
