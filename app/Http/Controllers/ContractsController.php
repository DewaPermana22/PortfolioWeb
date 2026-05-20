<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ContractsController extends Controller
{
    public function index()
    {
        return inertia('master/contracts/index');
    }

    public function create()
    {
        return inertia('master/contracts/create');
    }
}
