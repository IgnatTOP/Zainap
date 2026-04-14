<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\ShopOrder;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = request()->user();

        return Inertia::render('Client/Dashboard', [
            'nearestBooking' => Booking::query()
                ->where('user_id', $user->id)
                ->with('service')
                ->orderBy('shoot_date')
                ->first(),
            'recentOrders' => ShopOrder::query()
                ->where('user_id', $user->id)
                ->latest()
                ->limit(3)
                ->get(),
            'bookingsCount' => Booking::query()->where('user_id', $user->id)->count(),
        ]);
    }

    public function bookings(): Response
    {
        return Inertia::render('Client/Bookings/Index', [
            'bookings' => Booking::query()
                ->where('user_id', request()->user()->id)
                ->with(['service', 'payments'])
                ->latest()
                ->get(),
        ]);
    }

    public function booking(Booking $booking): Response
    {
        abort_unless($booking->user_id === request()->user()->id, 403);

        return Inertia::render('Client/Bookings/Show', [
            'booking' => $booking->load(['service', 'files', 'histories.actor', 'payments']),
        ]);
    }

    public function orders(): Response
    {
        return Inertia::render('Client/Orders/Index', [
            'orders' => ShopOrder::query()
                ->where('user_id', request()->user()->id)
                ->with('items.product.images')
                ->latest()
                ->get(),
        ]);
    }
}
