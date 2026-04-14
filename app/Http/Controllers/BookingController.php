<?php

namespace App\Http\Controllers;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\BookingFile;
use App\Models\BookingStatusHistory;
use App\Models\Payment;
use App\Models\Service;
use App\Services\CheckoutAccountService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function __construct(
        private readonly CheckoutAccountService $checkoutAccountService,
    ) {
    }

    public function create(): Response
    {
        return Inertia::render('Booking/Create', [
            'services' => Service::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(),
            'userProfile' => request()->user()?->only(['name', 'email', 'phone']),
        ]);
    }

    /**
     * Занятые интервалы съёмок на дату (для выбора времени в форме брони).
     */
    public function availability(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date' => ['required', 'date_format:Y-m-d', 'after_or_equal:today'],
        ]);

        $tz = config('app.timezone');
        $date = $validated['date'];

        $intervals = Booking::query()
            ->where('status', '!=', BookingStatus::Cancelled->value)
            ->whereNotNull('shoot_starts_at')
            ->whereNotNull('shoot_ends_at')
            ->whereDate('shoot_starts_at', $date)
            ->orderBy('shoot_starts_at')
            ->get(['shoot_starts_at', 'shoot_ends_at'])
            ->map(static function (Booking $booking) use ($tz): array {
                return [
                    'start' => $booking->shoot_starts_at->timezone($tz)->format('H:i'),
                    'end' => $booking->shoot_ends_at->timezone($tz)->format('H:i'),
                ];
            })
            ->values()
            ->all();

        return response()->json([
            'date' => $date,
            'work_start' => '09:00',
            'work_end' => '21:00',
            'busy' => $intervals,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'service_id' => ['required', 'exists:services,id'],
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => ['required', 'string', 'max:255'],
            'customer_email' => ['required', 'email', 'max:255'],
            'shoot_date' => ['required', 'date', 'after_or_equal:today'],
            'shoot_time' => ['required', 'string', 'regex:/^([01]\d|2[0-3]):[0-5]\d$/'],
            'comment' => ['nullable', 'string', 'max:2000'],
            'answers.location' => ['nullable', 'string', 'max:255'],
            'answers.goal' => ['nullable', 'string', 'max:255'],
            'references.*' => ['nullable', 'file', 'max:4096', 'mimes:jpg,jpeg,png,webp,pdf'],
            'reference_paths' => ['nullable', 'array'],
            'reference_paths.*' => ['string'],
        ]);

        $service = Service::query()->findOrFail($validated['service_id']);
        $checkoutAccount = $this->checkoutAccountService->resolve($request, $validated);

        $tz = config('app.timezone');
        $shootDate = $validated['shoot_date'];
        $shootTime = $validated['shoot_time'];
        $shootStartsAt = Carbon::parse($shootDate.' '.$shootTime, $tz);
        $shootEndsAt = $shootStartsAt->copy()->addMinutes($service->duration_minutes);

        $dayStart = Carbon::parse($shootDate.' 09:00:00', $tz);
        $dayEnd = Carbon::parse($shootDate.' 21:00:00', $tz);

        if ($shootStartsAt->lt($dayStart) || $shootEndsAt->gt($dayEnd)) {
            throw ValidationException::withMessages([
                'shoot_time' => 'Съёмка должна укладываться в интервал с 09:00 до 21:00 по выбранной дате с учётом длительности тарифа.',
            ]);
        }

        $booking = DB::transaction(function () use ($request, $validated, $service, $checkoutAccount, $shootStartsAt, $shootEndsAt) {
            $hasConflict = Booking::query()
                ->where('status', '!=', BookingStatus::Cancelled->value)
                ->whereNotNull('shoot_starts_at')
                ->whereNotNull('shoot_ends_at')
                ->where('shoot_starts_at', '<', $shootEndsAt)
                ->where('shoot_ends_at', '>', $shootStartsAt)
                ->lockForUpdate()
                ->exists();

            if ($hasConflict) {
                throw ValidationException::withMessages([
                    'shoot_time' => 'Это время уже занято другой бронью. Выберите другой слот.',
                ]);
            }

            $booking = Booking::create([
                'user_id' => $checkoutAccount->user->id,
                'service_id' => $service->id,
                'status' => BookingStatus::AwaitingPayment,
                'payment_status' => PaymentStatus::Pending,
                'customer_name' => $validated['customer_name'],
                'customer_phone' => $validated['customer_phone'],
                'customer_email' => $validated['customer_email'],
                'shoot_date' => $validated['shoot_date'],
                'shoot_time' => $validated['shoot_time'],
                'shoot_starts_at' => $shootStartsAt,
                'shoot_ends_at' => $shootEndsAt,
                'comment' => $validated['comment'] ?? null,
                'answers' => $validated['answers'] ?? [],
                'total_amount' => $service->price,
                'prepayment_amount' => (int) floor($service->price * 0.5),
                'paid_amount' => 0,
                'currency' => 'RUB',
            ]);

            $this->attachReferenceFiles($booking, $validated, $request);
            $this->createPrepaymentPayment($booking);
            $this->recordStatusHistory($booking, $checkoutAccount->user->id);

            return $booking;
        });

        return redirect()->route('payments.show', $booking->payments()->first());
    }

    private function attachReferenceFiles(Booking $booking, array $validated, Request $request): void
    {
        foreach ($validated['reference_paths'] ?? [] as $refPath) {
            BookingFile::create([
                'booking_id' => $booking->id,
                'original_name' => basename($refPath),
                'path' => $refPath,
                'mime_type' => 'image/jpeg',
                'size' => 0,
            ]);
        }

        foreach ($request->file('references', []) as $file) {
            $path = $file->store('booking-references', 'public');

            BookingFile::create([
                'booking_id' => $booking->id,
                'original_name' => $file->getClientOriginalName(),
                'path' => Storage::url($path),
                'mime_type' => $file->getMimeType() ?: 'application/octet-stream',
                'size' => $file->getSize(),
            ]);
        }
    }

    private function createPrepaymentPayment(Booking $booking): void
    {
        Payment::create([
            'payable_type' => Booking::class,
            'payable_id' => $booking->id,
            'provider' => 'acquiring',
            'external_id' => (string) Str::uuid(),
            'status' => PaymentStatus::Pending,
            'amount' => $booking->prepayment_amount,
            'currency' => 'RUB',
            'payload' => ['intent' => 'booking_prepayment'],
        ]);
    }

    private function recordStatusHistory(Booking $booking, int $userId): void
    {
        BookingStatusHistory::create([
            'booking_id' => $booking->id,
            'booking_status' => BookingStatus::AwaitingPayment,
            'payment_status' => PaymentStatus::Pending,
            'comment' => 'Заявка создана и направлена на оплату предоплаты.',
            'changed_by' => $userId,
            'created_at' => now(),
        ]);
    }
}
