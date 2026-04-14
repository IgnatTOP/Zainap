<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Products/Index', [
            'products' => Product::query()->with('images')->latest()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->saveProduct($request);

        return back();
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $this->saveProduct($request, $product);

        return back();
    }

    public function destroy(Product $product): RedirectResponse
    {
        $product->images()->delete();
        $product->delete();

        return back();
    }

    protected function saveProduct(Request $request, ?Product $product = null): void
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
            'short_description' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'stock' => ['required', 'integer', 'min:0'],
            'image_url' => ['nullable', 'string'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $record = $product ?? new Product();
        $record->fill([
            'title' => $validated['title'],
            'slug' => Str::slug($validated['title']),
            'sku' => $record->sku ?: strtoupper(Str::random(8)),
            'price' => $validated['price'],
            'short_description' => $validated['short_description'],
            'description' => $validated['description'],
            'stock' => $validated['stock'],
            'is_active' => (bool) ($validated['is_active'] ?? false),
        ]);
        $record->save();

        if (! empty($validated['image_url'])) {
            $record->images()->delete();

            ProductImage::create([
                'product_id' => $record->id,
                'path' => $validated['image_url'],
                'alt' => $record->title,
                'sort_order' => 1,
            ]);
        }
    }
}
