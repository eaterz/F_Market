<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Throttled public API routes (60 requests per minute)
Route::middleware('throttle:60,1')->group(function () {
    // Public API endpoints here
});

// Throttled authenticated API routes
Route::middleware(['auth:sanctum', 'throttle:60,1'])->group(function () {
    // Protected API endpoints here
});
