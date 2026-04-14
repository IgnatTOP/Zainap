<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\BookingStatusHistory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Bookings/Index', [
            'bookings' => Booking::query()
                ->with(['user', 'service', 'payments'])
                ->withCount('files')
                ->latest()
                ->get(),
        ]);
    }

    public function show(Booking $booking): Response
    {
        return Inertia::render('Admin/Bookings/Show', [
            'booking' => $booking->load(['user', 'service', 'files', 'histories.actor', 'payments']),
        ]);
    }

    public function update(Request $request, Booking $booking): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string'],
            'payment_status' => ['required', 'string'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $booking->update([
            'status' => $validated['status'],
            'payment_status' => $validated['payment_status'],
        ]);

        BookingStatusHistory::create([
            'booking_id' => $booking->id,
            'booking_status' => $validated['status'],
            'payment_status' => $validated['payment_status'],
            'comment' => $validated['comment'] ?? 'Статус обновлён администратором.',
            'changed_by' => $request->user()->id,
            'created_at' => now(),
        ]);

        return back();
    }
}
