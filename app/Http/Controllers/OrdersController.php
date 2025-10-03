<?php

namespace App\Http\Controllers;

use App\Models\Orders;
use GuzzleHttp\Promise\Create;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrdersController
{

    public function index()
    {
        $orders = Orders::where('user_id', auth()->user()->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function($order) {
                return [
                    'id' => $order->id,
                    'created_at' => $order->created_at,
                    'status' => $order->status,
                    'total' => $order->total,
                    'items' => json_decode($order->items, true)
                ];
            });

        return Inertia::render('Index', [
            'orders' => $orders
        ]);
    }


}
