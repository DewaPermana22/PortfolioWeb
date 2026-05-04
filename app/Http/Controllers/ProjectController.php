<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ProjectStack;
use App\Models\Stack;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index()
    {
        $data = Project::query()->with('techStacks')->latest()->paginate(5)->withQueryString();
        return inertia('master/projects/index', [
            "project" => $data
        ]);
    }

    public function create()
    {
        $techstack = Stack::latest()->get();
        return inertia('master/projects/create', [
            'tech_stack' => $techstack
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'url' => 'nullable|url|max:255',
            'attachment' => 'required|file|mimes:png,jpg,jpeg,svg,pdf|max:2048',
            'tech_stack_ids' => 'required|array',
            'tech_stack_ids.*' => 'exists:stacks,id'
        ]);

        try {
            $attachmentName = null;
            if ($request->hasFile('attachment')) {
                $file = $request->file('attachment');
                $attachmentName = time() . '_' . $file->getClientOriginalName();
                $file->storeAs('projects', $attachmentName, 'public');
            }

            $project = Project::create([
                'name' => $request->name,
                'description' => $request->description,
                'url' => $request->url,
                'attachment' => $attachmentName,
            ]);

            $project->techStacks()->attach($request->tech_stack_ids);
            return redirect()->route('my_projects.index')->with('success', 'Project created successfully.');
        } catch (Exception $e) {
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to create project: ' . $e->getMessage());
        }
    }

    public function show($id){
        $data = Project::with('techStacks')->findOrFail($id);
        return inertia('master/projects/view', [
            'detail' => $data
        ]);
    }

    public function edit() {}

    public function update($id) {}

    public function destroy($id)
    {
        try {
            $project = Project::findOrFail($id);
            return DB::transaction(function () use ($project) {
                if ($project->attachment) {
                    $imagePath = 'projects/' . $project->attachment;
                    if (Storage::disk('public')->exists($imagePath)) {
                        Storage::disk('public')->delete($imagePath);
                    }
                }
                $project->delete();
                return redirect()->back()->with('success', 'Project deleted successfully.');
            });
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to delete: ' . $e->getMessage());
        }
    }
}
