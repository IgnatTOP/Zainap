<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Services/Index', [
            'services' => Service::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Service::create($this->payload($request));

        return back();
    }

    public function update(Request $request, Service $service): RedirectResponse
    {
        $service->update($this->payload($request));

        return back();
    }

    public function destroy(Service $service): RedirectResponse
    {
        $service->delete();

        return back();
    }

    protected function payload(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
            'duration_minutes' => ['required', 'integer', 'min:30'],
            'short_description' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'includes_text' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        return [
            'title' => $validated['title'],
            'slug' => Str::slug($validated['title']),
            'price' => $validated['price'],
            'duration_minutes' => $validated['duration_minutes'],
            'short_description' => $validated['short_description'],
            'description' => $validated['description'],
            'includes' => collect(explode("\n", $validated['includes_text'] ?? ''))
                ->map(fn (string $item) => trim($item))
                ->filter()
                ->values()
                ->all(),
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_active' => (bool) ($validated['is_active'] ?? false),
        ];
    }
}
