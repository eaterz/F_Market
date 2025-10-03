<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Products;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController
{
    public function index()
    {
        $products = Products::all();
        return Inertia::render('Admin/Admin', ['products' => $products]);
    }

    public function create()
    {
        $category = Category::all();
        $brands = Brand::all();
        return Inertia::render('Admin/ProductsCreate', ['categories' => $category, 'brands' => $brands]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'required|string',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id',
            'brand_id' => 'required|exists:brands,id',
            'image' => 'required|url'
        ]);

        try {
            $product = Products::create($validated);
            return redirect()->route('admin.dashboard')
                ->with('success', 'Product created successfully.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to create product. ' . $e->getMessage());
        }
    }

    // NEW METHODS FOR EDIT AND DELETE

    public function edit(Products $product)
    {
        $categories = Category::all();
        $brands = Brand::all();

        return Inertia::render('Admin/Edit', [
            'product' => $product,
            'categories' => $categories,
            'brands' => $brands
        ]);
    }

    public function update(Request $request, Products $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'required|string',
            'stock' => 'required|integer|min:0',
            'category_id' => 'required|exists:categories,id',
            'brand_id' => 'required|exists:brands,id',
            'image' => 'required|url'
        ]);

        try {
            $product->update($validated);

            return redirect()->route('admin.dashboard')
                ->with('success', 'Product updated successfully.');

        } catch (\Exception $e) {
            return back()->with('error', 'Failed to update product. ' . $e->getMessage());
        }
    }

    public function destroy(Products $product)
    {
        try {
            $product->delete();

            return redirect()->back()
                ->with('success', 'Product deleted successfully.');

        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to delete product. It might be associated with orders.');
        }
    }
}
