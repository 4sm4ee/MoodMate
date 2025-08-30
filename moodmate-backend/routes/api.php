<?php

use Illuminate\Http\Request;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MoodEntryController;
use App\Http\Controllers\TipController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/tips/random', [TipController::class, 'random']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/moods', [MoodEntryController::class, 'index']);
    Route::post('/moods', [MoodEntryController::class, 'store']);
});