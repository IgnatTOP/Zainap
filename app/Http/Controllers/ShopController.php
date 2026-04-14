<?php

namespace App\Http\Controllers;

use App\Enums\ShopOrderStatus;
use App\Enums\PaymentStatus;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Payment;
use App\Models\Product;
use App\Models\ShopOrder;
use App\Models\ShopOrderItem;
use App\Services\CartResolver;
use App\Services\CheckoutAccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    public function __construct(
        private readonly CartResolver $cartResolver,
        private readonly CheckoutAccountService $checkoutAccountService,
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Shop/Index', [
            'products' => Product::query()->where('is_active', true)->with('images')->get(),
        ]);
    }

    public function show(Product $product): Response
    {
        abort_unless($product->is_active, 404);

        return Inertia::render('Shop/Show', [
            'product' => $product->load('images'),
            'recommended' => Product::query()
                ->with('images')
                ->where('is_active', true)
                ->whereKeyNot($product->id)
                ->limit(3)
                ->get(),
        ]);
    }

    public function cart(): Response
    {
        $cart = $this->cartForCurrentUser(request());

        return Inertia::render('Shop/Cart', [
            'cart' => $cart->load('items.product.images'),
        ]);
    }

    public function addToCart(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1', 'max:10'],
        ]);

        $product = Product::query()->findOrFail($validated['product_id']);
        $cart = $this->cartForCurrentUser($request);

        $item = $cart->items()->firstWhere('product_id', $product->id);

        if ($item) {
            $item->update(['quantity' => min($item->quantity + $validated['quantity'], 10)]);
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'product_id' => $product->id,
                'quantity' => $validated['quantity'],
                'unit_price' => $product->price,
            ]);
        }

        return back();
    }

    public function updateCartItem(Request $request, CartItem $cartItem): RedirectResponse
    {
        abort_unless($cartItem->cart_id === $this->cartForCurrentUser($request)->id, 403);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:10'],
        ]);

        $cartItem->update($validated);

        return back();
    }

    public function destroyCartItem(Request $request, CartItem $cartItem): RedirectResponse
    {
        abort_unless($cartItem->cart_id === $this->cartForCurrentUser($request)->id, 403);

        $cartItem->delete();

        return back();
    }

    public function storeOrder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => ['required', 'string', 'max:255'],
            'customer_email' => ['required', 'email', 'max:255'],
            'delivery_method' => ['required', 'string', 'max:255'],
            'payment_method' => ['required', 'string', Rule::in(['card_online', 'cash_on_delivery', 'bank_transfer'])],
            'delivery_address' => [
                Rule::requiredIf($request->input('delivery_method') === 'courier'),
                'nullable',
                'string',
                'max:1000',
            ],
            'comment' => ['nullable', 'string', 'max:2000'],
        ]);

        $checkoutAccount = $this->checkoutAccountService->resolve($request, $validated);
        $cart = $this->cartForCurrentUser($request)->load('items.product');
        abort_if($cart->items->isEmpty(), 422, 'Cart is empty.');

        $shopPayment = DB::transaction(function () use ($validated, $cart, $checkoutAccount) {
            $total = $cart->items->sum(fn (CartItem $item) => $item->quantity * $item->unit_price);

            $order = ShopOrder::create([
                'user_id' => $checkoutAccount->user->id,
                'status' => ShopOrderStatus::New,
                'customer_name' => $validated['customer_name'],
                'customer_phone' => $validated['customer_phone'],
                'customer_email' => $validated['customer_email'],
                'delivery_method' => $validated['delivery_method'],
                'payment_method' => $validated['payment_method'],
                'delivery_address' => $validated['delivery_address'] ?? null,
                'comment' => $validated['comment'] ?? null,
                'total_amount' => $total,
                'currency' => 'RUB',
            ]);

            foreach ($cart->items as $item) {
                ShopOrderItem::create([
                    'shop_order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'product_title' => $item->product->title,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'line_total' => $item->quantity * $item->unit_price,
                ]);
            }

            $cart->items()->delete();

            if ($validated['payment_method'] !== 'card_online') {
                return null;
            }

            return Payment::create([
                'payable_type' => ShopOrder::class,
                'payable_id' => $order->id,
                'provider' => 'acquiring',
                'external_id' => (string) Str::uuid(),
                'status' => PaymentStatus::Pending,
                'amount' => $total,
                'currency' => 'RUB',
                'payload' => ['intent' => 'shop_order_checkout'],
            ]);
        });

        if ($shopPayment) {
            return redirect()->route('payments.show', $shopPayment);
        }

        return redirect()->route('client.orders.index');
    }

    protected function cartForCurrentUser(Request $request): Cart
    {
        return $this->cartResolver->resolve($request);
    }
}
