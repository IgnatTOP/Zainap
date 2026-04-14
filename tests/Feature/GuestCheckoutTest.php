<?php

use App\Enums\PaymentStatus;
use App\Enums\ShopOrderStatus;
use App\Models\Booking;
use App\Models\Cart;
use App\Models\Payment;
use App\Models\Product;
use App\Models\Service;
use App\Models\ShopOrder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

it('requires delivery address for courier orders', function () {
    $product = Product::create([
        'title' => 'Sticker pack',
        'slug' => 'sticker-pack',
        'price' => 500,
        'short_description' => 'Stickers',
        'description' => 'Stickers',
        'is_active' => true,
        'stock' => 10,
    ]);

    $this->post(route('shop.cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertRedirect();

    $this->post(route('shop.orders.store'), [
        'customer_name' => 'No Address',
        'customer_phone' => '+79990000001',
        'customer_email' => 'no-address@example.com',
        'delivery_method' => 'courier',
        'payment_method' => 'card_online',
        'delivery_address' => '',
        'comment' => '',
    ])->assertSessionHasErrors('delivery_address');

    $this->assertGuest();
    expect(ShopOrder::query()->count())->toBe(0);
});

it('creates an account and order for guest checkout', function () {
    $product = Product::create([
        'title' => 'Photo book',
        'slug' => 'photo-book',
        'price' => 4900,
        'short_description' => 'Printed memories',
        'description' => 'Printed memories',
        'is_active' => true,
        'stock' => 10,
    ]);

    $this->post(route('shop.cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 2,
    ])->assertRedirect();

    $response = $this->post(route('shop.orders.store'), [
        'customer_name' => 'Guest Buyer',
        'customer_phone' => '+79990000000',
        'customer_email' => 'guest-buyer@example.com',
        'delivery_method' => 'courier',
        'payment_method' => 'cash_on_delivery',
        'delivery_address' => 'Moscow',
        'comment' => 'Call before delivery',
    ]);

    $user = User::query()->where('email', 'guest-buyer@example.com')->first();
    $order = ShopOrder::query()->where('customer_email', 'guest-buyer@example.com')->first();

    expect($user)->not->toBeNull();
    expect($order)->not->toBeNull();

    $response
        ->assertRedirect(route('client.orders.index'))
        ->assertSessionHas('generated_credentials.email', 'guest-buyer@example.com')
        ->assertSessionHas('account_created_from_checkout', true);

    $this->assertAuthenticatedAs($user);

    $this->assertDatabaseHas('shop_orders', [
        'id' => $order->id,
        'user_id' => $user->id,
        'total_amount' => 9800,
        'payment_method' => 'cash_on_delivery',
    ]);

    $this->assertDatabaseHas('shop_order_items', [
        'shop_order_id' => $order->id,
        'product_id' => $product->id,
        'quantity' => 2,
        'line_total' => 9800,
    ]);

    $this->assertDatabaseMissing('cart_items', [
        'product_id' => $product->id,
    ]);
});

it('sends card shop orders to payment and confirms after checkout', function () {
    $product = Product::create([
        'title' => 'Cap',
        'slug' => 'cap',
        'price' => 1500,
        'short_description' => 'Cap',
        'description' => 'Cap',
        'is_active' => true,
        'stock' => 10,
    ]);

    $this->post(route('shop.cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertRedirect();

    $response = $this->post(route('shop.orders.store'), [
        'customer_name' => 'Card Buyer',
        'customer_phone' => '+79990000002',
        'customer_email' => 'card-buyer@example.com',
        'delivery_method' => 'pickup',
        'payment_method' => 'card_online',
        'delivery_address' => '',
        'comment' => '',
    ]);

    $user = User::query()->where('email', 'card-buyer@example.com')->first();
    $payment = Payment::query()->where('payable_type', ShopOrder::class)->first();

    expect($user)->not->toBeNull();
    expect($payment)->not->toBeNull();

    $response->assertRedirect(route('payments.show', $payment));

    $this->assertAuthenticatedAs($user);

    $this->post(route('payments.complete', $payment), [
        'result' => 'success',
        'card_last4' => '4242',
        'card_brand' => 'visa',
        'cardholder_name' => 'CARD BUYER',
    ])->assertRedirect(route('client.orders.index'));

    $payment->refresh();
    expect($payment->status)->toBe(PaymentStatus::Paid);

    $order = $payment->payable;
    expect($order)->toBeInstanceOf(ShopOrder::class);
    expect($order->status)->toBe(ShopOrderStatus::Confirmed);
});

it('creates an account and booking for a guest', function () {
    $service = Service::create([
        'title' => 'Studio shoot',
        'slug' => 'studio-shoot',
        'price' => 12000,
        'duration_minutes' => 120,
        'short_description' => 'Two-hour shoot',
        'description' => 'Two-hour shoot',
        'includes' => ['Studio', 'Retouch'],
        'is_active' => true,
        'sort_order' => 1,
    ]);

    $response = $this->post(route('booking.store'), [
        'service_id' => $service->id,
        'customer_name' => 'Guest Client',
        'customer_phone' => '+79991112233',
        'customer_email' => 'guest-booking@example.com',
        'shoot_date' => now()->addWeek()->toDateString(),
        'shoot_time' => '14:00',
        'comment' => 'Need neutral background',
        'answers' => [
            'location' => 'Studio 1',
            'goal' => 'Lookbook',
        ],
        'reference_paths' => [],
    ]);

    $user = User::query()->where('email', 'guest-booking@example.com')->first();
    $booking = Booking::query()->where('customer_email', 'guest-booking@example.com')->first();
    $payment = Payment::query()->where('payable_type', Booking::class)->where('payable_id', $booking?->id)->first();

    expect($user)->not->toBeNull();
    expect($booking)->not->toBeNull();
    expect($payment)->not->toBeNull();

    $response
        ->assertRedirect(route('payments.show', $payment))
        ->assertSessionHas('generated_credentials.email', 'guest-booking@example.com')
        ->assertSessionHas('account_created_from_checkout', true);

    $this->assertAuthenticatedAs($user);

    $this->assertDatabaseHas('bookings', [
        'id' => $booking->id,
        'user_id' => $user->id,
        'service_id' => $service->id,
        'total_amount' => 12000,
        'prepayment_amount' => 6000,
    ]);
});

it('rejects guest checkout when the email already belongs to an existing account', function () {
    $user = User::factory()->create([
        'email' => 'existing@example.com',
    ]);

    $product = Product::create([
        'title' => 'Print set',
        'slug' => 'print-set',
        'price' => 2500,
        'short_description' => 'Print set',
        'description' => 'Print set',
        'is_active' => true,
        'stock' => 5,
    ]);

    $this->post(route('shop.cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertRedirect();

    $this->post(route('shop.orders.store'), [
        'customer_name' => 'Existing User',
        'customer_phone' => '+79997776655',
        'customer_email' => $user->email,
        'delivery_method' => 'pickup',
        'payment_method' => 'bank_transfer',
        'delivery_address' => '',
        'comment' => '',
    ])
        ->assertSessionHasErrors('customer_email');

    $this->assertGuest();
    expect(User::query()->where('email', 'existing@example.com')->count())->toBe(1);
    expect(ShopOrder::query()->count())->toBe(0);
});

it('merges the guest cart into the user cart on login', function () {
    $product = Product::create([
        'title' => 'Preset pack',
        'slug' => 'preset-pack',
        'price' => 1900,
        'short_description' => 'Preset pack',
        'description' => 'Preset pack',
        'is_active' => true,
        'stock' => 25,
    ]);

    $user = User::factory()->create([
        'email' => 'merge@example.com',
        'password' => Hash::make('password'),
    ]);

    $userCart = Cart::create([
        'user_id' => $user->id,
    ]);

    $userCart->items()->create([
        'product_id' => $product->id,
        'quantity' => 2,
        'unit_price' => $product->price,
    ]);

    $this->post(route('shop.cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertRedirect();

    $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'password',
    ])->assertRedirect(route('dashboard', absolute: false));

    $this->assertAuthenticatedAs($user);

    $this->assertDatabaseHas('cart_items', [
        'cart_id' => $userCart->id,
        'product_id' => $product->id,
        'quantity' => 3,
    ]);
});
