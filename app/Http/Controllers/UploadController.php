<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UploadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'file', 'max:20480', 'mimes:jpg,jpeg,png,gif,webp,heic,pdf'],
            'folder' => ['nullable', 'string', 'in:portfolio,products,avatars,references,covers'],
        ]);

        $folder = $request->input('folder', 'uploads');

        if (! $request->user() && $folder !== 'references') {
            abort(403);
        }

        $path = $request->file('file')->store($folder, 'public');

        return response()->json([
            'path' => '/storage/' . $path,
            'name' => $request->file('file')->getClientOriginalName(),
            'size' => $request->file('file')->getSize(),
        ]);
    }
}
