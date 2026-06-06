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

    Route::resource('stacks', TechStackController::class);
    Route::resource('my-projects', ProjectController::class);
    Route::resource('services', ServicesController::class);
    Route::resource('achievements', AchievementController::class);
    Route::resource('work-experiences', ExperienceController::class);
    Route::resource('contracts', ContractsController::class);
    Route::post('/contracts/{id}/complete', [ContractsController::class, 'complete'])->name('contracts.complete');
});

require __DIR__ . '/settings.php';
