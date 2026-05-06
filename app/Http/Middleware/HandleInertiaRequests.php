<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use App\Services\CartResolver;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    public function __construct(
        protected CartResolver $cartResolver,
    ) {}

    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $site = Setting::query()->where('key', 'site')->value('value') ?? [];
        $site = $this->normalizeBrandSiteTitle(is_array($site) ? $site : []);
        $modules = Setting::query()->where('key', 'modules')->value('value') ?? [];

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'generatedCredentials' => fn () => $request->session()->get('generated_credentials'),
                'accountCreatedFromCheckout' => fn () => $request->session()->get('account_created_from_checkout', false),
            ],
            'site' => $site,
            'modules' => $modules,
            'shop' => [
                'cartItemCount' => fn () => $this->cartResolver->count($request),
            ],
            'ziggy' => fn () => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
        ];
    }

    private function normalizeBrandSiteTitle(array $site): array
    {
        if (! isset($site['title']) || ! is_string($site['title'])) {
            return $site;
        }

        $site['title'] = str_replace(
            ['ZAINAP', 'Zainap', 'zainap', 'Zaynap', 'zaynap'],
            'ZAYNAP',
            $site['title'],
        );

        return $site;
    }
}
