<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\PortfolioProject;
use App\Models\Product;
use App\Models\Service;
use App\Models\ShopOrder;
use App\Models\Testimonial;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'users' => User::query()->count(),
                'bookings' => Booking::query()->count(),
                'services' => Service::query()->count(),
                'portfolioProjects' => PortfolioProject::query()->count(),
                'products' => Product::query()->count(),
                'orders' => ShopOrder::query()->count(),
                'testimonials' => Testimonial::query()->count(),
            ],
            'recentBookings' => Booking::query()->with(['user', 'service'])->latest()->limit(5)->get(),
        ]);
    }
}
