<?php

namespace App\Http\Controllers;

use App\Models\Stack;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Exception;

class TechStackController extends Controller
{
    // List data
    public function index()
    {
        $data = Stack::query()->latest()->paginate(5)->withQueryString();
        return Inertia::render('master/stack/index', ['stacks' => $data]);
    }

    // Page create
    public function create()
    {
        return Inertia::render('master/stack/create');
    }

    // Save data
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'icon' => 'required|mimetypes:image/jpeg,image/png,image/svg+xml|max:2048',
        ]);
        try {
            $data = $request->only('name');
            if ($request->hasFile('icon')) {
                $file = $request->file('icon');
                $fileName = Str::slug($request->name) . '-' . time() . '.' . $file->getClientOriginalExtension();
                $file->storeAs('stacks', $fileName, 'public');
                $data['icon'] = $fileName;
            }
            Stack::create($data);
            return redirect()->route('stacks.index')->with('success', 'Tech stack created successfully.');
        } catch (Exception $e) {
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to create stack: ' . $e->getMessage());
        }
    }

    // Page edit
    public function edit($id)
    {
        try {
            $stack = Stack::findOrFail($id);
            return Inertia::render('master/stack/edit', ['stack' => $stack]);
        } catch (Exception $e) {
            return redirect()->route('stacks.index')->with('error', 'Stack not found.');
        }
    }

    // Update data
    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'icon' => 'nullable|mimetypes:image/jpeg,image/png,image/svg+xml|max:2048',
        ]);
        try {
            $stack = Stack::findOrFail($id);
            $data = $request->only('name');

            if ($request->hasFile('icon')) {
                $file = $request->file('icon');
                $fileName = Str::slug($request->name) . '-' . time() . '.' . $file->getClientOriginalExtension();
                $file->storeAs('stacks', $fileName, 'public');
                $data['icon'] = $fileName;
                $oldImagePath = 'stacks/' . $stack->icon;
                if (Storage::disk('public')->exists($oldImagePath)) {
                    Storage::disk('public')->delete($oldImagePath);
                }
            }
            $stack->update($data);
            return redirect()->route('stacks.index')->with('success', 'Tech stack updated successfully.');
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to update stack: ' . $e->getMessage());
        }
    }

    // Delete data
    public function destroy($id)
    {
        try {
            $stack = Stack::findOrFail($id);
            $imagePath = 'stacks/' . $stack->icon;
            if (Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
            $stack->delete();
            return redirect()->route('stacks.index')->with('success', 'Tech stack and icon deleted successfully.');
        } catch (Exception $e) {
            return redirect()->route('stacks.index')->with('error', 'Failed to delete stack: ' . $e->getMessage());
        }
    }
}
