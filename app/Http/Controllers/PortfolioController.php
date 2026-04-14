<?php

namespace App\Http\Controllers;

use App\Models\PortfolioProject;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Portfolio/Index', [
            'projects' => PortfolioProject::query()
                ->where('is_published', true)
                ->withCount('images')
                ->latest('sort_date')
                ->get(),
        ]);
    }

    public function show(PortfolioProject $portfolioProject): Response
    {
        abort_unless($portfolioProject->is_published, 404);

        return Inertia::render('Portfolio/Show', [
            'project' => $portfolioProject->load('images'),
            'related' => PortfolioProject::query()
                ->where('is_published', true)
                ->whereKeyNot($portfolioProject->id)
                ->latest('sort_date')
                ->limit(3)
                ->get(),
        ]);
    }
}
