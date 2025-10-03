<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Products;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Database\Eloquent\Model;

class ProductsController
{

    public function index(Request $request)
    {
        $category = Category::where('id', $request->input('id'));
        $products = Products::where('category_id', $request->input('id'))->get();

        return Inertia::render('Products/Products', [
            'products' => $products,
            'category' => $category
        ]);
    }
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
