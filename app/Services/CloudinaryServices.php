<?php

namespace App\Services;

use Cloudinary\Configuration\Configuration;
use Cloudinary\Api\Upload\UploadApi;

class CloudinaryServices
{
    public function __construct()
    {
        Configuration::instance([
            'cloud' => [
                'cloud_name' => env('CLOUDINARY_CLOUD_NAME'),
                'api_key'    => env('CLOUDINARY_API_KEY'),
                'api_secret' => env('CLOUDINARY_API_SECRET'),
            ],
        ]);
    }

    public function upload($file, $folder = 'portfolio')
    {
        $upload = new UploadApi();
        return $upload->upload($file->getRealPath(), [
            'folder' => $folder,
            'resource_type' => 'auto',
        ]);
    }


    public function delete($url)
    {
        if (!$url) return;

    // Ekstrak public_id dari URL
    // Contoh URL: .../upload/v1234/folder/file.jpg -> public_id: folder/file
    $path = parse_url($url, PHP_URL_PATH);
    $segments = explode('/', $path);
    
    // Cari index 'upload' dan ambil setelahnya (melewati versi v1234...)
    $uploadIndex = array_search('upload', $segments);
    $publicIdWithExt = implode('/', array_slice($segments, $uploadIndex + 2));
    $publicId = pathinfo($publicIdWithExt, PATHINFO_FILENAME);

    $uploadApi = new UploadApi();
    return $uploadApi->destroy($publicId);
    }
}