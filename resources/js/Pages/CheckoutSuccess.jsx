import React, { useEffect } from 'react';
import Layout from '../Layouts/Layout';
import { CheckCircle, Package, CreditCard } from 'lucide-react';

const CheckoutSuccess = ({ auth, session, order_id }) => {
    useEffect(() => {
        // Clear cart on successful payment
        localStorage.removeItem('cart');

        // Dispatch cart update event to update all components
        const cartUpdateEvent = new CustomEvent('cartUpdated', {
            detail: { cart: [] }
        });
        window.dispatchEvent(cartUpdateEvent);

        // Force a page refresh for cart components if needed
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('storage', {
                detail: { key: 'cart', newValue: null }
            }));
        }, 100);

        console.log('Cart cleared after successful payment');
    }, []);

    return (
        <Layout auth={auth}>
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center">
                        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                            Payment Successful!
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Thank you for your order. Your payment has been processed successfully.
                        </p>
                    </div>

                    <div className="bg-white shadow rounded-lg p-6">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-500">Order Total</span>
                                <span className="text-lg font-bold text-gray-900">
                                    £{(session.amount_total / 100).toFixed(2)}
                                </span>
                            </div>

                            {session.customer_email && (
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-500">Email</span>
                                    <span className="text-sm text-gray-900">{session.customer_email}</span>
                                </div>
                            )}

                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-500">Order ID</span>
                                <span className="text-sm text-gray-900">#{order_id}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-500">Payment ID</span>
                                <span className="text-sm text-gray-900 truncate">
                                    {session.id.substring(0, 20)}...
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex">
                            <Package className="h-5 w-5 text-blue-600 mt-0.5" />
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-blue-800">
                                    What's next?
                                </h3>
                                <p className="mt-1 text-sm text-blue-700">
                                    You will receive an email confirmation shortly. Your order will be processed and shipped within 2-3 business days.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <a
                            href="/orders"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            View My Orders
                        </a>
                        <a
                            href="/"
                            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Continue Shopping
                        </a>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default CheckoutSuccess;
