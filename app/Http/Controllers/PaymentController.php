<?php

namespace App\Http\Controllers;

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Enums\ShopOrderStatus;
use App\Models\Booking;
use App\Models\BookingStatusHistory;
use App\Models\Payment;
use App\Models\ShopOrder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PaymentController extends Controller
{
    public function show(Payment $payment): Response
    {
        $payable = $payment->payable;

        abort_unless(
            $payable !== null && ($payable instanceof Booking || $payable instanceof ShopOrder)
            && $payable->user_id === request()->user()->id,
            403
        );

        if ($payable instanceof Booking) {
            return Inertia::render('Payments/Show', [
                'payment' => $payment,
                'context' => [
                    'type' => 'booking',
                    'booking' => $payable->load('service'),
                ],
            ]);
        }

        /** @var ShopOrder $payable */
        return Inertia::render('Payments/Show', [
            'payment' => $payment,
            'context' => [
                'type' => 'shop_order',
                'shopOrder' => $payable->load('items.product.images'),
            ],
        ]);
    }

    public function complete(Request $request, Payment $payment): RedirectResponse
    {
        $payable = $payment->payable;

        abort_unless(
            $payable !== null
            && ($payable instanceof Booking || $payable instanceof ShopOrder)
            && $payable->user_id === $request->user()->id,
            403
        );

        $validated = $request->validate([
            'result' => ['required', 'in:success,fail'],
            'card_last4' => [Rule::requiredIf($request->input('result') === 'success'), 'nullable', 'digits:4'],
            'card_brand' => [
                Rule::requiredIf($request->input('result') === 'success'),
                'nullable',
                'string',
                Rule::in(['visa', 'mastercard', 'mir', 'amex', 'unionpay', 'maestro', 'other']),
            ],
            'cardholder_name' => [Rule::requiredIf($request->input('result') === 'success'), 'nullable', 'string', 'max:120'],
        ]);

        DB::transaction(function () use ($validated, $payment, $request, $payable) {
            if ($validated['result'] === 'success') {
                $this->handlePaymentSuccess($payment, $payable, $validated, $request);
                return;
            }

            $this->handlePaymentFailure($payment, $payable, $request);
        });

        if ($payable instanceof ShopOrder) {
            return redirect()->route('client.orders.index');
        }

        return redirect()->route('client.bookings.show', $payable);
    }

    private function handlePaymentSuccess(Payment $payment, Booking|ShopOrder $payable, array $validated, Request $request): void
    {
        $cardPayload = [
            'result' => 'success',
            'card_last4' => $validated['card_last4'],
            'card_brand' => $validated['card_brand'],
            'cardholder_name' => $validated['cardholder_name'],
        ];

        if ($payable instanceof ShopOrder) {
            $payment->update([
                'status' => PaymentStatus::Paid,
                'paid_at' => now(),
                'payload' => array_merge($payment->payload ?? [], $cardPayload),
            ]);
            $payable->update(['status' => ShopOrderStatus::Confirmed]);
            return;
        }

        $payment->update([
            'status' => PaymentStatus::PartiallyPaid,
            'paid_at' => now(),
            'payload' => array_merge($payment->payload ?? [], $cardPayload),
        ]);

        $payable->update([
            'status' => BookingStatus::Confirmed,
            'payment_status' => PaymentStatus::PartiallyPaid,
            'paid_amount' => $payment->amount,
            'confirmed_at' => now(),
        ]);

        BookingStatusHistory::create([
            'booking_id' => $payable->id,
            'booking_status' => BookingStatus::Confirmed,
            'payment_status' => PaymentStatus::PartiallyPaid,
            'comment' => 'Предоплата успешно получена.',
            'changed_by' => $request->user()->id,
            'created_at' => now(),
        ]);
    }

    private function handlePaymentFailure(Payment $payment, Booking|ShopOrder $payable, Request $request): void
    {
        $payment->update([
            'status' => PaymentStatus::Failed,
            'failed_at' => now(),
            'payload' => array_merge($payment->payload ?? [], ['result' => 'failed']),
        ]);

        if ($payable instanceof ShopOrder) {
            return;
        }

        $payable->update([
            'status' => BookingStatus::AwaitingPayment,
            'payment_status' => PaymentStatus::Failed,
        ]);

        BookingStatusHistory::create([
            'booking_id' => $payable->id,
            'booking_status' => BookingStatus::AwaitingPayment,
            'payment_status' => PaymentStatus::Failed,
            'comment' => 'Оплата отклонена. Пользователь может повторить попытку.',
            'changed_by' => $request->user()->id,
            'created_at' => now(),
        ]);
    }
}
