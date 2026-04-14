<?php

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\Service;
use App\Models\User;
use Carbon\Carbon;

it('returns busy intervals for a date', function () {
    $service = Service::create([
        'title' => 'Pack A',
        'slug' => 'pack-a-'.uniqid(),
        'price' => 10000,
        'duration_minutes' => 120,
        'short_description' => 'Test',
        'description' => 'Test',
        'includes' => [],
        'is_active' => true,
        'sort_order' => 1,
    ]);

    $user = User::factory()->create();
    $date = now()->addWeek()->format('Y-m-d');
    $tz = config('app.timezone');

    $start = Carbon::parse($date.' 14:00:00', $tz);
    $end = $start->copy()->addMinutes(120);

    Booking::create([
        'user_id' => $user->id,
        'service_id' => $service->id,
        'status' => BookingStatus::Confirmed,
        'payment_status' => PaymentStatus::Paid,
        'customer_name' => 'X',
        'customer_phone' => '+79991112233',
        'customer_email' => 'x@test.com',
        'shoot_date' => $date,
        'shoot_time' => '14:00',
        'shoot_starts_at' => $start,
        'shoot_ends_at' => $end,
        'total_amount' => 10000,
        'prepayment_amount' => 5000,
        'paid_amount' => 5000,
        'currency' => 'RUB',
    ]);

    $response = $this->getJson(route('booking.availability', ['date' => $date]));

    $response->assertOk();
    $response->assertJsonPath('date', $date);
    $response->assertJsonCount(1, 'busy');
    $response->assertJsonPath('busy.0.start', '14:00');
    $response->assertJsonPath('busy.0.end', '16:00');
});

it('rejects availability for past dates', function () {
    $this->getJson(route('booking.availability', ['date' => now()->subDay()->format('Y-m-d')]))
        ->assertUnprocessable();
});
