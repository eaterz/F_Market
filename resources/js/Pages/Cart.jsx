import React, { useState, useEffect } from 'react';
import { getCartItems, removeFromCart, updateCartItemQuantity, clearCart } from '@/utils/cartUtils.js';
import { Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import Layout from '../Layouts/Layout';
import axios from "axios";

const Cart = ({auth}) => {
    const [cartItems, setCartItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);

    useEffect(() => {
        setCartItems(getCartItems());
        setIsLoading(false);

        const handleCartUpdate = (event) => {
            const { cart } = event.detail;
            setCartItems(cart);
        };

        window.addEventListener('cartUpdated', handleCartUpdate);
        return () => window.removeEventListener('cartUpdated', handleCartUpdate);
    }, []);

    const handleQuantityChange = (product_id, size, newQuantity) => {
        if (newQuantity < 1) return;
        const updatedCart = updateCartItemQuantity(product_id, size, newQuantity);
        setCartItems(updatedCart);
    };

    const handleRemoveItem = (product_id, size) => {
        const updatedCart = removeFromCart(product_id, size);
        setCartItems(updatedCart);
    };

    const handleClearCart = () => {
        const emptiedCart = clearCart();
        setCartItems(emptiedCart);
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const handleCheckout = async () => {
        if (!auth.user) {
            alert('Please login to proceed with checkout');
            return;
        }

        if (cartItems.length === 0) {
            alert('Your cart is empty');
            return;
        }

        setIsProcessingCheckout(true);

        try {
            const response = await axios.post('/checkout/create-session', {
                items: cartItems
            });

            // Redirect to Stripe Checkout
            window.location.href = response.data.checkout_url;
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to start checkout: ' + (error.response?.data?.error || error.message));
            setIsProcessingCheckout(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    return (
        <Layout auth={auth}>
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 sm:gap-0">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Shopping Cart</h2>
                    {cartItems.length > 0 && (
                        <button
                            onClick={handleClearCart}
                            className="text-red-600 hover:text-red-800 font-medium text-sm px-3 py-1 rounded-md hover:bg-red-50 transition-colors"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {cartItems.length === 0 ? (
                    <div className="text-center py-12 sm:py-8">
                        <p className="text-gray-500 text-base sm:text-lg">Your cart is empty</p>
                    </div>
                ) : (
                    <>
                        <div className="space-y-3 sm:space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={`${item.product_id}-${item.size}`}
                                    className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg"
                                >
                                    {/* Mobile: Image and main info in row */}
                                    <div className="flex items-start gap-3 w-full sm:w-auto">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 relative flex-shrink-0">
                                            <img
                                                src={item.image || '/default-product.jpg'}
                                                alt={item.name}
                                                className="w-full h-full object-cover rounded-md"
                                            />
                                        </div>

                                        <div className="flex-grow min-w-0">
                                            <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{item.name}</h3>
                                            <p className="text-gray-600 text-xs sm:text-sm">Size: {item.size}</p>
                                            <p className="text-gray-800 font-medium text-sm sm:text-base">£{item.price.toFixed(2)}</p>
                                        </div>

                                        {/* Mobile: Remove button in top right */}
                                        <button
                                            onClick={() => handleRemoveItem(item.product_id, item.size)}
                                            className="sm:hidden p-2 text-red-600 hover:text-red-800 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
                                            disabled={isProcessingCheckout}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {/* Mobile: Quantity controls in full width row */}
                                    <div className="flex items-center justify-between w-full sm:w-auto sm:justify-start sm:gap-4">
                                        <div className="flex items-center gap-3 sm:gap-2 bg-gray-50 rounded-lg px-3 py-2">
                                            <button
                                                onClick={() => handleQuantityChange(item.product_id, item.size, item.quantity - 1)}
                                                className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                                                disabled={isProcessingCheckout}
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => handleQuantityChange(item.product_id, item.size, item.quantity + 1)}
                                                className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                                                disabled={isProcessingCheckout}
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Desktop: Remove button */}
                                        <button
                                            onClick={() => handleRemoveItem(item.product_id, item.size)}
                                            className="hidden sm:block p-2 text-red-600 hover:text-red-800 rounded-full hover:bg-red-50 transition-colors"
                                            disabled={isProcessingCheckout}
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Mobile-friendly checkout section */}
                        <div className="mt-6 sm:mt-8 border-t pt-4 sm:pt-6">
                            <div className="flex justify-between items-center mb-4 sm:mb-6">
                                <span className="text-lg sm:text-xl font-semibold text-gray-800">Total</span>
                                <span className="text-xl sm:text-2xl font-bold text-gray-900">
                                    £{calculateTotal().toFixed(2)}
                                </span>
                            </div>

                            {!auth.user && (
                                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <p className="text-yellow-800 text-sm">
                                        Please login to proceed with checkout
                                    </p>
                                </div>
                            )}

                            <button
                                onClick={handleCheckout}
                                disabled={isProcessingCheckout || !auth.user}
                                className="w-full bg-blue-600 text-white py-3 sm:py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base sm:text-lg"
                            >
                                {isProcessingCheckout ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <CreditCard className="w-5 h-5" />
                                        Proceed to Checkout
                                    </>
                                )}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </Layout>
    );
};

export default Cart;
