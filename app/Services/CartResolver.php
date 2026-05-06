<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CartResolver
{
    private const GUEST_TOKEN_SESSION_KEY = 'shop_guest_token';

    public function resolve(Request $request): Cart
    {
        if ($request->user()) {
            return $this->resolveForUser($request, $request->user());
        }

        $token = $this->guestToken($request, true);

        return Cart::query()->firstOrCreate([
            'guest_token' => $token,
        ]);
    }

    public function count(Request $request): int
    {
        if ($request->user()) {
            return $this->resolveForUser($request, $request->user())
                ->items()
                ->sum('quantity');
        }

        $guestToken = $this->guestToken($request, false);

        if (! $guestToken) {
            return 0;
        }

        $cart = Cart::query()
            ->where('guest_token', $guestToken)
            ->first();

        if (! $cart) {
            return 0;
        }

        return $cart->items()->sum('quantity');
    }

    public function resolveForUser(Request $request, User $user): Cart
    {
        $userCart = Cart::query()->firstOrCreate([
            'user_id' => $user->id,
        ], [
            'guest_token' => null,
        ]);

        $guestToken = $request->session()->get(self::GUEST_TOKEN_SESSION_KEY);

        if (! $guestToken) {
            return $userCart;
        }

        $guestCart = Cart::query()
            ->where('guest_token', $guestToken)
            ->whereNull('user_id')
            ->with('items')
            ->first();

        if (! $guestCart || $guestCart->id === $userCart->id) {
            $this->forgetGuestToken($request);

            return $userCart;
        }

        foreach ($guestCart->items as $guestItem) {
            $existingItem = $userCart->items()->firstWhere('product_id', $guestItem->product_id);

            if ($existingItem) {
                $existingItem->update([
                    'quantity' => min($existingItem->quantity + $guestItem->quantity, 10),
                ]);

                $guestItem->delete();

                continue;
            }

            $guestItem->update([
                'cart_id' => $userCart->id,
            ]);
        }

        $guestCart->delete();
        $this->forgetGuestToken($request);

        return $userCart->fresh('items');
    }

    public function forgetGuestToken(Request $request): void
    {
        $request->session()->forget(self::GUEST_TOKEN_SESSION_KEY);
    }

    private function guestToken(Request $request, bool $create): ?string
    {
        $token = $request->session()->get(self::GUEST_TOKEN_SESSION_KEY);

        if ($token || ! $create) {
            return $token;
        }

        $token = (string) Str::uuid();
        $request->session()->put(self::GUEST_TOKEN_SESSION_KEY, $token);

        return $token;
    }
}
