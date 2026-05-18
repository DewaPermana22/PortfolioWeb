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
            'format' => 'webp',
            'quality' => 'auto'
        ]);
    }
    public function delete($url)
    {
        if (!$url) return null;
        try {
            $path = parse_url($url, PHP_URL_PATH);
            preg_match('/\/upload\/(?:v\d+\/)?(.+)\.[a-z]+$/i', $path, $matches);
            if (isset($matches[1])) {
                $publicId = $matches[1];
                $uploadApi = new UploadApi();
                return $uploadApi->destroy($publicId);
            }
            return ['result' => 'error', 'message' => 'Invalid Cloudinary URL structure'];
        } catch (\Exception $e) {
            return ['result' => 'error', 'message' => $e->getMessage()];
        }
    }
}
