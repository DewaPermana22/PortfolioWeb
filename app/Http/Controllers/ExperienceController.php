<?php

namespace App\Http\Controllers;

use App\JobType;
use App\Models\Experience;
use App\Models\ExperienceAttachment;
use App\Services\CloudinaryServices;
use App\WorkType;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class ExperienceController extends Controller
{
    protected $cloudinary;

    public function __construct(CloudinaryServices $cloudinary)
    {
        $this->cloudinary = $cloudinary;
    }

    public function index()
    {
        $data = Experience::query()->with(['attachments'])
            ->latest()->paginate(5)->withQueryString();
        return inertia('master/experiences/index', [
            "experience" => $data
        ]);
    }

    public function create()
    {
        return inertia('master/experiences/create', [
            'job_types' => JobType::options(),
            'work_types' => WorkType::options()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'job_position' => 'required|string|max:255',
            'company_name' => 'required|string|max:255',
            'company_location' => 'required|string|max:255',
            'job_type'  => ['required', 'string', 'max:255', Rule::enum(JobType::class)],
            'work_type' => ['required', 'string', 'max:255', Rule::enum(WorkType::class)],
            'description' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date',
            'attachment' => 'required|array',
            'attachment.*' => 'file|mimes:png,jpg,jpeg|max:102400',
        ]);

        $uploadedCloudinaryIds = [];
        DB::beginTransaction();
        try {
            $experience = Experience::create([
                'job_position' => $request->job_position,
                'company_name' => $request->company_name,
                'company_location' => $request->company_location,
                'job_type' => $request->job_type,
                'work_type' => $request->work_type,
                'description' => $request->description,
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
            ]);

            if ($request->hasFile('attachment')) {
                foreach ($request->file('attachment') as $file) {
                    $result = $this->cloudinary->upload($file, 'portfolio/experiences');
                    $uploadedCloudinaryIds[] = $result['public_id'];

                    ExperienceAttachment::create([
                        'experience_id' => $experience->id,
                        'attachment' => $result['secure_url'],
                        'public_id' => $result['public_id']
                    ]);
                }
            }
            DB::commit();
            return redirect()->route('work-experiences.index')->with('success', 'Work experience added successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            foreach ($uploadedCloudinaryIds as $publicId) {
                $this->cloudinary->delete($publicId, ['resource_type' => 'image']);
            }
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to add work experience: ' . $e->getMessage());
        }
    }

    public function show($id)
    {
        $data = Experience::with(['attachments'])->findOrFail($id);
        return inertia('master/experiences/show', [
            'detail' => $data
        ]);
    }

    public function edit($id)
    {
        $data = Experience::with('attachments')->findOrFail($id);
        return inertia('master/experiences/edit', [
            'experience' => $data,
            'job_types' => JobType::options(),
            'work_types' => WorkType::options()
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'job_position' => 'required|string|max:255',
            'company_name' => 'required|string|max:255',
            'company_location' => 'required|string|max:255',
            'job_type'  => ['required', 'string', 'max:255', Rule::enum(JobType::class)],
            'work_type' => ['required', 'string', 'max:255', Rule::enum(WorkType::class)],
            'description' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date',
            'attachment' => 'nullable|array',
            'attachment.*' => 'file|mimes:png,jpg,jpeg|max:102400',
            'deleted_attachments' => 'nullable|array',
            'deleted_attachments.*' => 'string',
        ]);

        DB::beginTransaction();
        try {
            $experience = Experience::findOrFail($id);
            $experience->update([
                'job_position' => $request->job_position,
                'company_name' => $request->company_name,
                'company_location' => $request->company_location,
                'job_type' => $request->job_type,
                'work_type' => $request->work_type,
                'description' => $request->description,
                'start_date' => $request->start_date,
                'end_date' => $request->end_date,
            ]);

            if ($request->has('deleted_attachments')) {
                foreach ($request->deleted_attachments as $url) {
                    $attachment = ExperienceAttachment::where('experience_id', $experience->id)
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
                $currentCount = ExperienceAttachment::where('experience_id', $experience->id)->count();
                foreach ($request->file('attachment') as $file) {
                    if ($currentCount >= 5) break;
                    $result = $this->cloudinary->upload($file, 'portfolio/experiences');

                    ExperienceAttachment::create([
                        'experience_id' => $experience->id,
                        'attachment' => $result['secure_url'],
                        'public_id' => $result['public_id'],
                    ]);
                    $currentCount++;
                }
            }
            DB::commit();
            return redirect()->route('work-experiences.index')
                ->with('success', 'Work experience updated successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to update Work experience: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        try {
            $experience = Experience::with('attachments')->findOrFail($id);
            return DB::transaction(function () use ($experience) {
                foreach ($experience->attachments as $attachment) {
                    if ($attachment->public_id) {
                        $this->cloudinary->delete($attachment->public_id, ['resource_type' => 'image']);
                    }
                    $attachment->delete();
                }
                $experience->delete();
                return redirect()->back()
                    ->with('success', 'Work experience and its attachments deleted successfully.');
            });
        } catch (Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to delete work experience:' . $e->getMessage());
        }
    }
}
