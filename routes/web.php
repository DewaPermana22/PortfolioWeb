<?php

use App\Http\Controllers\AchievementController;
use App\Http\Controllers\HomePageController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ServicesController;
use App\Http\Controllers\TechStackController;
use App\Http\Controllers\TipTapUploadController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomePageController::class, 'index'])->name('home');
Route::get('/lists-service', [HomePageController::class, 'listOfServices'])->name('services.list');
Route::get('/projects', [HomePageController::class, 'project'])->name('projects.list');
Route::get('/projects/{id}', [HomePageController::class, 'projectDetail'])->name('projects.detail');
Route::get('/achievements', [HomePageController::class, 'achievement'])->name('achievement.list');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    //Post image for tiptap editor
    Route::post('/tiptap-upload', [TipTapUploadController::class, 'store'])->name('tiptap.upload');

    Route::resource('stacks', TechStackController::class)->names([
        'index' => 'stacks.index',
        'create' => 'stacks.create',
        'store' => 'stacks.store',
        'destroy' => 'stacks.destroy',
    ]);

    Route::resource('my_projects', ProjectController::class)->names([
        'index' => 'my_projects.index',
        'create' => 'my_projects.create',
        'store' => 'my_projects.store',
        'show' => 'my_projects.show',
        'edit' => 'my_projects.edit',
        'update' => 'my_projects.update',
        'destroy' => 'my_projects.destroy',
    ]);

    Route::resource('services', ServicesController::class)->names([
        'index' => 'services.index',
        'create' => 'services.create',
        'store' => 'services.store',
        'edit' => 'services.edit',
        'update' => 'services.update',
        'destroy' => 'services.destroy',
    ]);

    Route::resource('my_achievements', AchievementController::class)->names([
        'index' => 'my_achievements.index',
        'create' => 'my_achievements.create',
        'store' => 'my_achievements.store',
        'show' => 'my_achievements.show',
        'edit' => 'my_achievements.edit',
        'update' => 'my_achievements.update',
        'destroy' => 'my_achievements.destroy',
    ]);

});

require __DIR__ . '/settings.php';
