<?php

namespace App\Http\Controllers;

use App\Models\Achievement;
use App\Models\Project;
use App\Models\Services;
use App\Models\Stack;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        return inertia('dashboard', [
            'project_total' => Project::count(),
            'service_total' => Services::count(),
            'techstack_total' => Stack::count(),
            'achievement_total' => Achievement::count(),
        ]);
    }
}
