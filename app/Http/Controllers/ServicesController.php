<?php

namespace App\Http\Controllers;

use App\Models\Services;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServicesController extends Controller
{
    // get index page
    public function index()
    {
        $data = Services::query()->latest()->paginate(5)->withQueryString();
        return Inertia::render('master/my_services/index', ['services' => $data]);
    }

    //get create form / create
    public function create()
    {
        return Inertia::render('master/my_services/create');
    }

    // store in DB
    public function store(Request $request)
    {
        $validate =  $request->validate([
            'icon' => 'required|string|max:255',
            'name' => 'required|string|max:255',
            'description' => 'required|string',
        ]);
        try {
            Services::create($validate);
            return redirect()->route('services.index')->with('success', 'Services created successfully.');
        } catch (Exception $e) {
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to create service: ' . $e->getMessage());
        }
    }

    public function edit($id)
    {
        $data = Services::findOrFail($id);
        return Inertia::render('master/my_services/edit', ['service' => $data]);
    }

    public function update(Request $request, $id)
    {
        $service = Services::findOrFail($id);
        $validate =  $request->validate([
            'icon' => 'required|string|max:255',
            'name' => 'required|string|max:255',
            'description' => 'required|string',
        ]);
        try {
            $service->update($validate);
            return redirect()->route('services.index')->with('success', 'Service updated successfully.');
        } catch (Exception $e) {
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to update service: ' . $e->getMessage());
        }
    }

    public function destroy($id){
        $service = Services::findOrFail($id);
        try {
            $service->delete();
            return redirect()->route('services.index')->with('success', 'Service deleted successfully.');
        } catch (Exception $e) {
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to delete service: ' . $e->getMessage());
        }
    }
}
