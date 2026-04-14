<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Settings/Index', [
            'site' => Setting::query()->where('key', 'site')->value('value') ?? [],
            'modules' => Setting::query()->where('key', 'modules')->value('value') ?? [],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'instagram' => ['nullable', 'string', 'max:255'],
            'vk' => ['nullable', 'string', 'max:255'],
            'telegram' => ['nullable', 'string', 'max:255'],
            'shop_enabled' => ['nullable', 'boolean'],
            'bonus_enabled' => ['nullable', 'boolean'],
            'likes_enabled' => ['nullable', 'boolean'],
        ]);

        Setting::query()->updateOrCreate(
            ['key' => 'site'],
            ['value' => [
                'title' => $validated['title'],
                'subtitle' => $validated['subtitle'],
                'phone' => $validated['phone'],
                'email' => $validated['email'],
                'instagram' => $validated['instagram'] ?? null,
                'vk' => $validated['vk'] ?? null,
                'telegram' => $validated['telegram'] ?? null,
            ]]
        );

        Setting::query()->updateOrCreate(
            ['key' => 'modules'],
            ['value' => [
                'shop_enabled' => (bool) ($validated['shop_enabled'] ?? false),
                'bonus_enabled' => (bool) ($validated['bonus_enabled'] ?? false),
                'likes_enabled' => (bool) ($validated['likes_enabled'] ?? false),
            ]]
        );

        return back();
    }
}
