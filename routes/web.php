<?php

use App\Http\Controllers\HomePageController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ServicesController;
use App\Http\Controllers\TechStackController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomePageController::class, 'index'])->name('home');
Route::get('/lists-service', [HomePageController::class, 'listOfServices'])->name('services.list');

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

    Route::resource('services', ServicesController::class)->names([
        'index' => 'services.index',
        'create' => 'services.create',
        'store' => 'services.store',
    ]);
});

require __DIR__ . '/settings.php';
