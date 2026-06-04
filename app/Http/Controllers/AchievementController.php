<?php

namespace App\Http\Controllers;

use App\Models\Achievement;
use App\Models\AchievementAttachment;
use App\Services\CloudinaryServices;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AchievementController extends Controller
{
    protected $cloudinary;

    public function __construct(CloudinaryServices $cloudinary)
    {
        $this->cloudinary = $cloudinary;
    }

    public function index()
    {
        $data = Achievement::with('attachments')->latest()->paginate(5);
        return inertia('master/achievements/index', [
            'achievement' => $data
        ]);
    }

    public function create()
    {
        return inertia('master/achievements/create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'attachment' => 'required|array',
            'attachment.*' => 'file|mimes:png,jpg,jpeg|max:102400',
            'issued_date' => 'required|date',
            'issued_by' => 'required|string|max:255',
        ]);

        $uploadedCloudinaryIds = [];
        DB::beginTransaction();
        try {
            $achivement = Achievement::create([
                'name' => $request->name,
                'description' => $request->description,
                'icon' => $request->icon,
                'issued_date' => $request->issued_date,
                'issued_by' => $request->issued_by,
            ]);

            if ($request->hasFile('attachment')) {
                foreach ($request->file('attachment') as $file) {
                    $result = $this->cloudinary->upload($file, 'portfolio/achievements');
                    $uploadedCloudinaryIds[] = $result['public_id'];

                    AchievementAttachment::create([
                        'achievement_id' => $achivement->id,
                        'attachment' => $result['secure_url'],
                        'public_id' => $result['public_id']
                    ]);
                }
            }
            DB::commit();
            return redirect()->route('my_achievements.index')->with('success', 'Achievement created successfully.');
        } catch (Exception $e) {
            DB::rollback();
            foreach ($uploadedCloudinaryIds as $publicId) {
                $this->cloudinary->delete($publicId, ['resource_type' => 'image']);
            }
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to create achievement: ' . $e->getMessage());
        }
    }

    public function edit($id)
    {
        $data = Achievement::with('attachments')->findOrFail($id);
        return inertia('master/achievements/edit', [
            'achievement' => $data
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'attachment' => 'nullable|array',
            'attachment.*' => 'file|mimes:png,jpg,jpeg|max:102400',
            'issued_date' => 'required|date',
            'issued_by' => 'required|string|max:255',
            'deleted_attachments' => 'nullable|array',
            'deleted_attachments.*' => 'string',
        ]);

        DB::beginTransaction();
        try {
            $achivement = Achievement::findOrFail($id);
            $achivement->update([
                'name' => $request->name,
                'description' => $request->description,
                'icon' => $request->icon,
                'issued_date' => $request->issued_date,
                'issued_by' => $request->issued_by,
            ]);

            if ($request->has('deleted_attachments')) {
                foreach ($request->deleted_attachments as $url) {
                    $attachment = AchievementAttachment::where('achievement_id', $achivement->id)
                        ->where('attachment', $url)
                        ->first();

                    if ($attachment) {
                        if ($attachment->public_id) {
                            $response = $this->cloudinary->delete($attachment->public_id, ['resource_type' => 'image']);

                            if (!isset($response['result']) || $response['result'] !== 'ok') {
                                throw new Exception("Cloudinary failed to delete asset: " . ($response['result'] ?? 'unknown error'));
                            }
                        }
                        $attachment->delete();
                    }
                }
            }

            if ($request->hasFile('attachment')) {
                $currentCount = AchievementAttachment::where('achievement_id', $achivement->id)->count();
                foreach ($request->file('attachment') as $file) {
                    if ($currentCount >= 5) break;
                    $result = $this->cloudinary->upload($file, 'portfolio/achievements');

                    AchievementAttachment::create([
                        'achievement_id' => $achivement->id,
                        'attachment' => $result['secure_url'],
                        'public_id' => $result['public_id'],
                    ]);
                    $currentCount++;
                }
            }
            DB::commit();
            return redirect()->route('my_achievements.index')
                ->with('success', 'Achievement updated successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to update achievement: ' . $e->getMessage());
        }
    }

    public function show($id)
    {
        $data = Achievement::with('attachments')->findOrFail($id);
        return inertia('master/achievements/show', [
            'detail' => $data
        ]);
    }

    public function destroy($id)
    {
        try {
            $achievement = Achievement::with('attachments')->findOrFail($id);
            return DB::transaction(function () use ($achievement) {
                foreach ($achievement->attachments as $attachment) {
                    if ($attachment->public_id) {
                        $this->cloudinary->delete($attachment->public_id, ['resource_type' => 'image']);
                    }
                    $attachment->delete();
                }
                $achievement->delete();
                return redirect()->back()
                    ->with('success', 'Achievement and its attachments deleted successfully.');
            });
        } catch (Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to delete: ' . $e->getMessage());
        }
    }
}
