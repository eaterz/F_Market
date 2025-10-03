<?php

namespace App\Http\Controllers;

use App\Models\OrderItem;
use App\Models\Orders;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Stripe\Stripe;
use Stripe\Checkout\Session;

class CartController extends Controller
{
    public function index()
    {
        return Inertia::render('Cart');
    }

    public function createCheckoutSession(Request $request)
    {
        if (!Auth::check()) {
            return response()->json(['error' => 'Please login to proceed'], 401);
        }

        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer',
            'items.*.name' => 'required|string',
            'items.*.price' => 'required|numeric|min:0',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.size' => 'required|string',
            'items.*.image' => 'nullable|string',
        ]);

        Stripe::setApiKey(config('services.stripe.secret'));

        $items = $request->input('items');
        $lineItems = [];

        foreach ($items as $item) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => 'gbp',
                    'product_data' => [
                        'name' => $item['name'],
                        'description' => 'Size: ' . $item['size'],
                        'images' => $item['image'] ? [$item['image']] : [],
                    ],
                    'unit_amount' => intval($item['price'] * 100),
                ],
                'quantity' => $item['quantity'],
            ];
        }

        try {
            $session = Session::create([
                'payment_method_types' => ['card'],
                'line_items' => $lineItems,
                'mode' => 'payment',
                'success_url' => route('checkout.success') . '?session_id={CHECKOUT_SESSION_ID}',
                'cancel_url' => route('cart.index'),
                'metadata' => [
                    'user_id' => Auth::id(),
                    'cart_items' => json_encode($items),
                ],
                'billing_address_collection' => 'required',
                'shipping_address_collection' => [
                    'allowed_countries' => ['GB', 'US', 'CA', 'AU'],
                ],
            ]);

            return response()->json(['checkout_url' => $session->url]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to create checkout session'], 500);
        }
    }

    public function checkoutSuccess(Request $request)
    {
        $sessionId = $request->get('session_id');

        if (!$sessionId) {
            return redirect()->route('cart.index')->with('error', 'Invalid session');
        }

        Stripe::setApiKey(config('services.stripe.secret'));

        try {
            $session = Session::retrieve($sessionId);

            if ($session->payment_status === 'paid') {
                $existingOrder = Orders::where('stripe_session_id', $sessionId)->first();

                if (!$existingOrder) {
                    $cartItems = json_decode($session->metadata->cart_items, true);
                    $order = $this->createOrder($cartItems, $session);
                } else {
                    $order = $existingOrder;
                }

                return Inertia::render('CheckoutSuccess', [
                    'session' => [
                        'id' => $session->id,
                        'amount_total' => $session->amount_total,
                        'currency' => $session->currency,
                        'customer_email' => $session->customer_details->email ?? null,
                    ],
                    'order_id' => $order->id,
                ]);
            }
        } catch (\Exception $e) {
            return redirect()->route('cart.index')->with('error', 'Payment verification failed');
        }

        return redirect()->route('cart.index')->with('error', 'Payment not completed');
    }

    private function createOrder($items, $session)
    {
        // Format billing address properly
        $billingAddress = null;
        if (isset($session->customer_details->address)) {
            $addr = $session->customer_details->address;
            $billingAddress = [
                'line1' => $addr->line1,
                'line2' => $addr->line2,
                'city' => $addr->city,
                'state' => $addr->state,
                'postal_code' => $addr->postal_code,
                'country' => $addr->country,
            ];
        }

        // Format shipping address properly
        $shippingAddress = null;
        if (isset($session->shipping_details->address)) {
            $addr = $session->shipping_details->address;
            $shippingAddress = [
                'line1' => $addr->line1,
                'line2' => $addr->line2,
                'city' => $addr->city,
                'state' => $addr->state,
                'postal_code' => $addr->postal_code,
                'country' => $addr->country,
            ];
        }

        $order = Orders::create([
            'user_id' => $session->metadata->user_id,
            'stripe_session_id' => $session->id,
            'total_amount' => $session->amount_total / 100,
            'status' => 'paid',
            'customer_email' => $session->customer_details->email ?? null,
            'billing_address' => $billingAddress ? json_encode($billingAddress) : null,
            'shipping_address' => $shippingAddress ? json_encode($shippingAddress) : null,
        ]);

        foreach ($items as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'name' => $item['name'],
                'size' => $item['size'],
                'price' => $item['price'],
                'quantity' => $item['quantity'],
                'image' => $item['image'] ?? null,
            ]);
        }

        return $order;
    }

    public function orders()
    {
        $orders = Orders::with('items')
            ->where('user_id', Auth::id())
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Orders/Index', [
            'orders' => $orders
        ]);
    }

    public function showOrder($id)
    {
        $order = Orders::with('items')
            ->where('user_id', Auth::id())
            ->findOrFail($id);

        return Inertia::render('Orders/Show', [
            'order' => $order
        ]);
    }


    public function cancelOrder($id)
    {
        $order = Orders::where('user_id', Auth::id())
            ->where('id', $id)
            ->firstOrFail();


        if (!in_array(strtolower($order->status), ['paid', 'pending'])) {
            return back()->with('error', 'This order cannot be cancelled.');
        }


        $order->update(['status' => 'cancelled']);

        return back()->with('success', 'Order has been cancelled successfully.');
    }
}
