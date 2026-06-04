<?php

namespace App\Http\Controllers;

use App\Concerns\HasCloudinaryUtil;
use App\Models\Resume;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Services\CloudinaryServices;

class ResumeController extends Controller
{
    protected $cloudinary;

    public function __construct(CloudinaryServices $cloudinary)
    {
        $this->cloudinary = $cloudinary;
    }

    public function index()
    {
        $data = Resume::latest()->first();
        return inertia('settings/resume', [
            'resumes' => $data
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'version' => 'required|in:id,eng',
            'attachment' => 'required|file|mimes:pdf|max:10000',
        ]);
        $uploadedCloudinaryId = null;
        DB::beginTransaction();
        try {
            $existingResume = Resume::where('version', $request->version)->first();
            if ($existingResume && $existingResume->public_id) {
                $this->cloudinary->delete($existingResume->public_id);
                $existingResume->delete();
            }

            if ($request->hasFile('attachment')) {
                $file = $request->file('attachment');
                $result = $this->cloudinary->upload($file, 'portfolio/resumes');
                $filePath = $result['secure_url'];
                $uploadedCloudinaryId = $result['public_id'];
            } else {
                throw new Exception('Resume does not exist and no file was uploaded.');
            }

            Resume::create([
                'name' => $request->name,
                'version' => $request->version,
                'file_path' => $filePath,
                'public_id' => $uploadedCloudinaryId,
            ]);
            DB::commit();
            return redirect()->back()->with(
                'success',
                'Resume uploaded and version updated successfully.'
            );
        } catch (Exception $e) {
            DB::rollback();
            if ($uploadedCloudinaryId) {
                $this->cloudinary->delete($uploadedCloudinaryId);
            }
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to upload resume: ' . $e->getMessage());
        }
    }
}
