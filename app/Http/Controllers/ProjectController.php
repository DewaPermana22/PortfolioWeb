<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ProjectAttachment;
use App\Models\Services;
use App\Models\Stack;
use App\Services\CloudinaryServices;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProjectController extends Controller
{
    protected $cloudinary;

    public function __construct(CloudinaryServices $cloudinary)
    {
        $this->cloudinary = $cloudinary;
    }

    public function index()
    {
        $data = Project::query()->with(['techStacks', 'services', 'attachments'])
            ->latest()->paginate(5)->withQueryString();
        return inertia('master/projects/index', [
            "project" => $data
        ]);
    }

    public function create()
    {
        $services = Services::latest()->get();
        $techstack = Stack::latest()->get();
        return inertia('master/projects/create', [
            'tech_stack' => $techstack,
            'services' => $services
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'url' => 'nullable|url|max:255',
            'attachment' => 'required|array',
            'attachment.*' => 'file|mimes:png,jpg,jpeg|max:102400',
            'tech_stack_ids' => 'required|array',
            'tech_stack_ids.*' => 'exists:stacks,id',
            'service_id' => 'required|exists:services,id'
        ]);

        $uploadedCloudinaryIds = [];
        DB::beginTransaction();
        try {
            $project = Project::create([
                'name' => $request->name,
                'description' => $request->description,
                'url' => $request->url,
                'service_id' => $request->service_id,
            ]);

            if ($request->hasFile('attachment')) {
                foreach ($request->file('attachment') as $file) {
                    $result = $this->cloudinary->upload($file, 'portfolio/projects');
                    $uploadedCloudinaryIds[] = $result['public_id'];

                    ProjectAttachment::create([
                        'project_id' => $project->id,
                        'attachment' => $result['secure_url'],
                        'public_id' => $result['public_id']
                    ]);
                }
            }
            $project->techStacks()->attach($request->tech_stack_ids);
            DB::commit();
            return redirect()->route('my-projects.index')->with('success', 'Project created successfully.');
        } catch (Exception $e) {
            DB::rollback();
            foreach ($uploadedCloudinaryIds as $publicId) {
                $this->cloudinary->delete($publicId, ['resource_type' => 'image']);
            }
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to create project: ' . $e->getMessage());
        }
    }

    public function show($id)
    {
        $data = Project::with(['techStacks', 'services', 'attachments'])->findOrFail($id);
        return inertia('master/projects/show', [
            'detail' => $data
        ]);
    }

    public function edit($id)
    {
        $services = Services::latest()->get();
        $techstack = Stack::latest()->get();
        $data = Project::with(['techStacks', 'services', 'attachments'])->findOrFail($id);
        return inertia('master/projects/edit', [
            'project' => $data,
            'tech_stack' => $techstack,
            'services' => $services
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'service_id' => 'required|exists:services,id',
            'description' => 'required|string',
            'url' => 'nullable|url|max:255',
            'attachment' => 'nullable|array',
            'attachment.*' => 'file|mimes:png,jpg,jpeg|max:102400',
            'tech_stack_ids' => 'required|array',
            'tech_stack_ids.*' => 'exists:stacks,id',
            'deleted_attachments' => 'nullable|array',
            'deleted_attachments.*' => 'string',
        ]);

        DB::beginTransaction();
        try {
            $project = Project::findOrFail($id);
            $project->update([
                'name' => $request->name,
                'description' => $request->description,
                'url' => $request->url,
                'service_id' => $request->service_id,
            ]);

            if ($request->has('deleted_attachments')) {
                foreach ($request->deleted_attachments as $url) {
                    $attachment = ProjectAttachment::where('project_id', $project->id)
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
                $currentCount = ProjectAttachment::where('project_id', $project->id)->count();
                foreach ($request->file('attachment') as $file) {
                    if ($currentCount >= 5) break;
                    $result = $this->cloudinary->upload($file, 'portfolio/projects');

                    ProjectAttachment::create([
                        'project_id' => $project->id,
                        'attachment' => $result['secure_url'],
                        'public_id' => $result['public_id'],
                    ]);
                    $currentCount++;
                }
            }
            $project->techStacks()->sync($request->tech_stack_ids);
            DB::commit();
            return redirect()->route('my_projects.index')
                ->with('success', 'Project updated successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to update project: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        try {
            $project = Project::with('attachments')->findOrFail($id);
            return DB::transaction(function () use ($project) {
                foreach ($project->attachments as $attachment) {
                    if ($attachment->public_id) {
                        $this->cloudinary->delete($attachment->public_id, ['resource_type' => 'image']);
                    }
                    $attachment->delete();
                }
                $project->delete();
                return redirect()->back()
                    ->with('success', 'Project and its attachments deleted successfully.');
            });
        } catch (Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to delete: ' . $e->getMessage());
        }
    }
}
