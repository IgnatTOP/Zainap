<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Testimonials/Index', [
            'testimonials' => Testimonial::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Testimonial::create($this->payload($request));

        return back();
    }

    public function update(Request $request, Testimonial $testimonial): RedirectResponse
    {
        $testimonial->update($this->payload($request));

        return back();
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        $testimonial->delete();

        return back();
    }

    protected function payload(Request $request): array
    {
        $validated = $request->validate([
            'author_name' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'author_avatar' => ['nullable', 'string'],
            'review_date' => ['nullable', 'date'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_published' => ['nullable', 'boolean'],
        ]);

        return [
            'author_name' => $validated['author_name'],
            'content' => $validated['content'],
            'author_avatar' => $validated['author_avatar'] ?? null,
            'review_date' => $validated['review_date'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => (bool) ($validated['is_published'] ?? false),
        ];
    }
}
