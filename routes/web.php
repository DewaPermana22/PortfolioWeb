<?php

use App\Http\Controllers\AchievementController;
use App\Http\Controllers\ClientsController;
use App\Http\Controllers\ContractsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExperienceController;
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
Route::get('/honors-and-awards', [HomePageController::class, 'achievement'])->name('achievement.list');
Route::get('/experiences', [HomePageController::class, 'experience'])->name('experience.list');
Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('dashboard', DashboardController::class)->names([
        'index' => 'dashboard.index'
    ]);

    //Post image for tiptap editor
    Route::post('/tiptap-upload', [TipTapUploadController::class, 'store'])->name('tiptap.upload');
    Route::post('/clients/add', [ClientsController::class, 'store'])->name('clients.store');

    Route::resource('stacks', TechStackController::class)->names([
        'index' => 'stacks.index',
        'create' => 'stacks.create',
        'store' => 'stacks.store',
        'destroy' => 'stacks.destroy',
    ]);

    Route::resource('my-projects', ProjectController::class)->names([
        'index' => 'my-projects.index',
        'create' => 'my-projects.create',
        'store' => 'my-projects.store',
        'show' => 'my-projects.show',
        'edit' => 'my-projects.edit',
        'update' => 'my-projects.update',
        'destroy' => 'my-projects.destroy',
    ]);

    Route::resource('services', ServicesController::class)->names([
        'index' => 'services.index',
        'create' => 'services.create',
        'store' => 'services.store',
        'edit' => 'services.edit',
        'update' => 'services.update',
        'destroy' => 'services.destroy',
    ]);

    Route::resource('achievements', AchievementController::class)->names([
        'index' => 'achievements.index',
        'create' => 'achievements.create',
        'store' => 'achievements.store',
        'show' => 'achievements.show',
        'edit' => 'achievements.edit',
        'update' => 'achievements.update',
        'destroy' => 'achievements.destroy',
    ]);

    Route::resource('work-experiences', ExperienceController::class)->names([
        'index' => 'work-experiences.index',
        'create' => 'work-experiences.create',
        'store' => 'work-experiences.store',
        'edit' => 'work-experiences.edit',
        'update' => 'work-experiences.update',
    ]);

    Route::resource('contracts', ContractsController::class)->names([
        'index' => 'contracts.index',
        'create' => 'contracts.create',
        'store' => 'contracts.store',
        'show' => 'contracts.show',
        'edit' => 'contracts.edit',
    ]);
});

require __DIR__ . '/settings.php';
