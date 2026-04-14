<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PortfolioImage;
use App\Models\PortfolioProject;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Portfolio/Index', [
            'projects' => PortfolioProject::query()->with('images')->latest()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->saveProject($request);

        return back();
    }

    public function update(Request $request, PortfolioProject $portfolioProject): RedirectResponse
    {
        $this->saveProject($request, $portfolioProject);

        return back();
    }

    public function destroy(PortfolioProject $portfolioProject): RedirectResponse
    {
        $portfolioProject->images()->delete();
        $portfolioProject->delete();

        return back();
    }

    protected function saveProject(Request $request, ?PortfolioProject $project = null): void
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'cover_image' => ['required', 'string'],
            'cover_focal_x' => ['nullable', 'integer', 'min:0', 'max:100'],
            'cover_focal_y' => ['nullable', 'integer', 'min:0', 'max:100'],
            'layout_template' => ['required', 'in:editorial-grid,three-by-three,vertical-story'],
            'theme_background' => ['required', 'string', 'max:20'],
            'theme_text' => ['required', 'string', 'max:20'],
            'theme_accent' => ['required', 'string', 'max:20'],
            'seo_title' => ['nullable', 'string', 'max:255'],
            'seo_description' => ['nullable', 'string', 'max:255'],
            'gallery_images_text' => ['nullable', 'string'],
            'gallery_images' => ['nullable', 'array'],
            'gallery_images.*.path' => ['string'],
            'gallery_images.*.focal_x' => ['nullable', 'integer', 'min:0', 'max:100'],
            'gallery_images.*.focal_y' => ['nullable', 'integer', 'min:0', 'max:100'],
            'is_published' => ['nullable', 'boolean'],
        ]);

        DB::transaction(function () use ($validated, $project) {
            $record = $project ?? new PortfolioProject();

            $record->fill([
                'title' => $validated['title'],
                'slug' => Str::slug($validated['title']),
                'excerpt' => $validated['excerpt'],
                'subtitle' => $validated['subtitle'] ?? null,
                'description' => $validated['description'],
                'cover_image' => $validated['cover_image'],
                'cover_focal_x' => $validated['cover_focal_x'] ?? 50,
                'cover_focal_y' => $validated['cover_focal_y'] ?? 30,
                'layout_template' => $validated['layout_template'],
                'theme_background' => $validated['theme_background'],
                'theme_text' => $validated['theme_text'],
                'theme_accent' => $validated['theme_accent'],
                'seo_title' => $validated['seo_title'] ?? null,
                'seo_description' => $validated['seo_description'] ?? null,
                'is_published' => (bool) ($validated['is_published'] ?? false),
                'published_at' => ($validated['is_published'] ?? false) ? now() : null,
                'sort_date' => now()->toDateString(),
            ]);
            $record->save();

            $rawImages = collect($validated['gallery_images'] ?? [])->filter()->values();

            if ($rawImages->isEmpty()) {
                $rawImages = collect(explode("\n", $validated['gallery_images_text'] ?? ''))
                    ->map(fn (string $url) => trim($url))
                    ->filter()
                    ->values()
                    ->map(fn (string $url) => ['path' => $url, 'focal_x' => 50, 'focal_y' => 50]);
            }

            if ($rawImages->isNotEmpty()) {
                $record->images()->delete();

                $rawImages->each(function (array $item, int $index) use ($record) {
                    PortfolioImage::create([
                        'portfolio_project_id' => $record->id,
                        'path' => $item['path'],
                        'alt' => $record->title.' image '.($index + 1),
                        'sort_order' => $index + 1,
                        'focal_x' => $item['focal_x'] ?? 50,
                        'focal_y' => $item['focal_y'] ?? 50,
                    ]);
                });
            }
        });
    }
}
