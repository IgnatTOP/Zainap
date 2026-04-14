<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Enums\ShopOrderStatus;
use App\Models\ShopOrder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Orders/Index', [
            'orders' => ShopOrder::with('items.product.images')
                ->latest()
                ->get(),
        ]);
    }

    public function update(Request $request, ShopOrder $shopOrder): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string'],
        ]);

        $shopOrder->update([
            'status' => $validated['status'],
        ]);

        return back();
    }
}
