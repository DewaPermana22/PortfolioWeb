<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Services;
use App\Models\Stack;
use Inertia\Inertia;

class HomePageController extends Controller
{
    public function index()
    {
        $services = Services::latest()->take(6)->get();
        $tech = Stack::all();
        return Inertia::render('welcome', [
            'services' => $services,
            'stack' => $tech,
        ]);
    }

    public function listOfServices()
    {
        $services = Services::all();
        return Inertia::render('home/list_of_services', [
            'list_services' => $services
        ]);
    }

    public function project()
    {
        $data = Project::with(['techStacks', 'attachments'])
            ->latest()
            ->get();
        return Inertia::render('home/project', [
            'projects' => $data
        ]);
    }

    public function projectDetail($id)
    {
        $data = Project::with(['techStacks', 'attachments', 'services'])
            ->findOrFail($id);
        return Inertia::render('home/project_detail', [
            'project' => $data
        ]);
    }
}
