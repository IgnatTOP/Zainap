<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CheckoutAccountService
{
    public function __construct(
        private readonly CartResolver $cartResolver,
    ) {
    }

    /**
     * @param  array{customer_name:string,customer_phone:string,customer_email:string}  $customerData
     */
    public function resolve(Request $request, array $customerData): CheckoutAccountResult
    {
        if ($request->user()) {
            return new CheckoutAccountResult($request->user(), false);
        }

        $existingUser = User::query()
            ->where('email', $customerData['customer_email'])
            ->first();

        if ($existingUser) {
            throw ValidationException::withMessages([
                'customer_email' => 'Профиль с этим email уже существует. Войдите в аккаунт или восстановите пароль, чтобы продолжить.',
            ]);
        }

        $generatedPassword = Str::password(12, letters: true, numbers: true, symbols: false, spaces: false);

        $user = User::create([
            'name' => $customerData['customer_name'],
            'email' => $customerData['customer_email'],
            'phone' => $customerData['customer_phone'],
            'password' => Hash::make($generatedPassword),
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        $this->cartResolver->resolveForUser($request, $user);

        $request->session()->flash('generated_credentials', [
            'email' => $user->email,
            'password' => $generatedPassword,
        ]);
        $request->session()->flash('account_created_from_checkout', true);

        return new CheckoutAccountResult($user, true, $generatedPassword);
    }
}
