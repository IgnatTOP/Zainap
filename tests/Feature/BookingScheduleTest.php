<?php

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\Service;
use App\Models\User;
use Carbon\Carbon;

function makeBookableService(int $durationMinutes = 180): Service
{
    return Service::create([
        'title' => 'Test package',
        'slug' => 'test-package-'.uniqid(),
        'price' => 10000,
        'duration_minutes' => $durationMinutes,
        'short_description' => 'Test',
        'description' => 'Test',
        'includes' => [],
        'is_active' => true,
        'sort_order' => 1,
    ]);
}

function bookingPayload(Service $service, User $user, string $date, string $time): array
{
    return [
        'service_id' => $service->id,
        'customer_name' => $user->name,
        'customer_phone' => '+79990001122',
        'customer_email' => $user->email,
        'shoot_date' => $date,
        'shoot_time' => $time,
        'comment' => null,
        'answers' => ['location' => '', 'goal' => ''],
        'reference_paths' => [],
    ];
}

it('rejects overlapping bookings for the same time window', function () {
    $service = makeBookableService(180);
    $date = now()->addWeek()->toDateString();
    $userA = User::factory()->create();
    $userB = User::factory()->create();

    $this->actingAs($userA)
        ->post(route('booking.store'), bookingPayload($service, $userA, $date, '14:00'))
        ->assertRedirect();

    $this->actingAs($userB)
        ->post(route('booking.store'), bookingPayload($service, $userB, $date, '15:00'))
        ->assertSessionHasErrors('shoot_time');

    expect(Booking::query()->count())->toBe(1);
});

it('allows back-to-back bookings when the first ends exactly when the second starts', function () {
    $service = makeBookableService(180);
    $date = now()->addWeek()->toDateString();
    $userA = User::factory()->create();
    $userB = User::factory()->create();

    $this->actingAs($userA)
        ->post(route('booking.store'), bookingPayload($service, $userA, $date, '14:00'))
        ->assertRedirect();

    $this->actingAs($userB)
        ->post(route('booking.store'), bookingPayload($service, $userB, $date, '17:00'))
        ->assertRedirect();

    expect(Booking::query()->count())->toBe(2);
});

it('rejects bookings that would end after 21:00', function () {
    $service = makeBookableService(180);
    $date = now()->addWeek()->toDateString();
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('booking.store'), bookingPayload($service, $user, $date, '20:00'))
        ->assertSessionHasErrors('shoot_time');

    expect(Booking::query()->count())->toBe(0);
});

it('rejects bookings before 09:00', function () {
    $service = makeBookableService(60);
    $date = now()->addWeek()->toDateString();
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('booking.store'), bookingPayload($service, $user, $date, '08:30'))
        ->assertSessionHasErrors('shoot_time');
});

it('does not treat cancelled bookings as blocking the slot', function () {
    $service = makeBookableService(120);
    $date = now()->addWeek()->toDateString();
    $holder = User::factory()->create();

    $start = Carbon::parse($date.' 14:00', config('app.timezone'));
    $end = $start->copy()->addMinutes($service->duration_minutes);

    Booking::create([
        'user_id' => $holder->id,
        'service_id' => $service->id,
        'status' => BookingStatus::Cancelled,
        'payment_status' => PaymentStatus::Pending,
        'customer_name' => $holder->name,
        'customer_phone' => '+79991112233',
        'customer_email' => $holder->email,
        'shoot_date' => $date,
        'shoot_time' => '14:00',
        'shoot_starts_at' => $start,
        'shoot_ends_at' => $end,
        'total_amount' => $service->price,
        'prepayment_amount' => (int) floor($service->price * 0.5),
        'paid_amount' => 0,
        'currency' => 'RUB',
    ]);

    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('booking.store'), bookingPayload($service, $user, $date, '14:00'))
        ->assertRedirect();

    expect(Booking::query()->where('status', '!=', BookingStatus::Cancelled->value)->count())->toBe(1);
});
