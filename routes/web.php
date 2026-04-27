<?php

use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TechStackController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::resource('stacks', TechStackController::class)->names([
        'index' => 'stacks.index',
        'create' => 'stacks.create',
        'store' => 'stacks.store',
        'destroy' => 'stacks.destroy',
    ]);

    Route::resource('projects', ProjectController::class)->names([
        'index' => 'projects.index',
    ]);


});

require __DIR__.'/settings.php';
