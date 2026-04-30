<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Stack;
use Exception;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        $data = Project::query()->latest()->paginate(5)->withQueryString();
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

    public function edit(){
        
    }

    public function update($id){

    }

    public function destroy($id){
        
    }
}
