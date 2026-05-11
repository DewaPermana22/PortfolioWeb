<?php

namespace App\Http\Controllers;

use App\Services\CloudinaryServices;
use Illuminate\Http\Request;

class TipTapUploadController extends Controller
{

    protected $cloudinary;
    public function __construct(CloudinaryServices $cloudinary)
    {
        $this->cloudinary = $cloudinary;
    }

    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|image|max:4096',
        ]);

        $result = $this->cloudinary->upload($request->file('file'), 'portfolio_detail');

        // 2. Kembalikan URL dalam format JSON
        // Pastikan key-nya adalah 'url' agar sesuai dengan response.data.url di React
        return response()->json([
            'url' => $result['secure_url']
        ]);
    }
}
