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

        return response()->json([
            'url' => $result['secure_url']
        ]);
    }
}
