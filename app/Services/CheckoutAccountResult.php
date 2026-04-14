<?php

namespace App\Services;

use App\Models\User;

class CheckoutAccountResult
{
    public function __construct(
        public readonly User $user,
        public readonly bool $accountCreated,
        public readonly ?string $generatedPassword = null,
    ) {
    }
}
