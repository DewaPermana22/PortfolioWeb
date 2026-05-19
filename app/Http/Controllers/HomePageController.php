<?php

namespace App\Http\Controllers;

use App\Models\Achievement;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Services;
use App\Models\Stack;

class HomePageController extends Controller
{
    public function index()
    {
        $services = Services::latest()->take(6)->get();
        $latest_projects = Project::query()->with(['techStacks', 'services', 'attachments'])->latest()->take(5)->get();
        $tech = Stack::all();
        return inertia('welcome', [
            'services' => $services,
            'recent_projects' => $latest_projects,
            'stack' => $tech,
        ]);
    }

    public function listOfServices()
    {
        $services = Services::all();
        return inertia('home/services/list_of_services', [
            'list_services' => $services
        ]);
    }

    public function project()
    {
        $data = Project::with(['techStacks', 'attachments'])
            ->latest()
            ->get();
        return inertia('home/projects/project', [
            'projects' => $data
        ]);
    }

    public function projectDetail($id)
    {
        $data = Project::with(['techStacks', 'attachments', 'services'])
            ->findOrFail($id);
        return inertia('home/projects/project_detail', [
            'project' => $data
        ]);
    }

    public function achievement()
    {
        $data = Achievement::with('attachments')->get();
        return inertia('home/achievements/index', [
            'achievements' => $data
        ]);
    }

    public function experience()
    {
        $data = Experience::with('attachments')->get();
        return inertia('home/experiences/index', [
            'experiences' => $data
        ]);
    }
}
