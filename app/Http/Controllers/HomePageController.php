<?php

namespace App\Http\Controllers;

use App\Models\Services;
use App\Models\Stack;
use Inertia\Inertia;

class HomePageController extends Controller
{
    public function index(){
        $services = Services::all();
        $tech = Stack::all();
        return Inertia::render('welcome', [
            'services' => $services,
            'stack' => $tech,
        ]);
    }
}
