<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrdersController;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    // Check if user is authenticated
    if (Auth::check()) {
        return Inertia::render('Welcome');
    }

    // For non-admin or guest users, render the Welcome page
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

//products
Route::middleware('auth')->group(function () {
    Route::get('/products', [ProductsController::class, 'index'])
        ->name('products.index');
});

//cart and checkout
Route::middleware('auth')->group(function () {
    Route::get('/cart', [CartController::class, 'index'])
        ->name('cart.index');

    // Stripe checkout routes
    Route::post('/checkout/create-session', [CartController::class, 'createCheckoutSession'])
        ->name('checkout.create-session');
    Route::get('/checkout/success', [CartController::class, 'checkoutSuccess'])
        ->name('checkout.success');
});

//orders
Route::middleware('auth')->group(function () {
    Route::get('/orders', [CartController::class, 'orders']) // Use CartController for orders
    ->name('orders.index');
    Route::get('/orders/{id}', [CartController::class, 'showOrder'])
        ->name('orders.show');
    // Add this to your routes/web.php file
    Route::post('/orders/{id}/cancel', [CartController::class, 'cancelOrder'])->name('orders.cancel');
});


//admin
Route::middleware('auth')->group(function () {
    Route::get('/admin', [AdminController::class, 'index'])
        ->name('admin.dashboard');
    Route::get('/admin/create', [AdminController::class, 'create'])
        ->name('admin.create');
    Route::post('/admin/store', [AdminController::class, 'store'])
        ->name('admin.store');
    Route::get('/admin/products/edit/{product}', [AdminController::class, 'edit'])->name('admin.products.edit');
    Route::put('/admin/products/{product}', [AdminController::class, 'update'])->name('admin.products.update');
    Route::delete('/admin/products/{product}', [AdminController::class, 'destroy'])->name('admin.products.destroy');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
