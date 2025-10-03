import React from 'react';
import Layout from '../../Layouts/Layout';
// Using native Date formatting instead of date-fns
import { ChevronDown, ChevronUp, Package, Mail, MapPin, Eye, X, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { Link, router } from '@inertiajs/react';

const OrderStatus = ({ status }) => {
    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            processing: 'bg-blue-100 text-blue-800',
            paid: 'bg-green-100 text-green-800',
            completed: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800'
        };
        return colors[status?.toLowerCase()] || 'bg-gray-100 text-gray-800';
    };

    return (
        <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(status)}`}>
            {status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown'}
        </span>
    );
};

const CancelModal = ({ isOpen, onClose, onConfirm, orderId }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleCancel = async () => {
        setIsLoading(true);
        try {
            await onConfirm(orderId);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-4 sm:p-6 mx-4">
                <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-red-500 flex-shrink-0" />
                    <h3 className="text-base sm:text-lg font-semibold">Cancel Order</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-6">
                    Are you sure you want to cancel order #{orderId}? This action cannot be undone.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors disabled:opacity-50 order-2 sm:order-1"
                    >
                        Keep Order
                    </button>
                    <button
                        onClick={handleCancel}
                        disabled={isLoading}
                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed order-1 sm:order-2"
                    >
                        {isLoading ? 'Cancelling...' : 'Yes, Cancel Order'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const OrderCard = ({ order, onCancelOrder }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);

    // Parse addresses safely
    const billingAddress = order.billing_address ? JSON.parse(order.billing_address) : null;
    const shippingAddress = order.shipping_address ? JSON.parse(order.shipping_address) : null;

    const formatAddress = (address) => {
        if (!address) return null;
        const parts = [
            address.line1,
            address.line2,
            address.city,
            address.state,
            address.postal_code,
            address.country
        ].filter(Boolean);
        return parts.join(', ');
    };

    const canCancel = order.status?.toLowerCase() === 'paid' || order.status?.toLowerCase() === 'pending';

    const handleCancelConfirm = async (orderId) => {
        await onCancelOrder(orderId);
        setShowCancelModal(false);
    };

    return (
        <>
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4">
                {/* Mobile-first header layout */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-3 sm:space-y-0">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 sm:gap-3">
                            <Package className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold">Order #{order.id}</h3>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            Placed on {new Date(order.created_at).toLocaleDateString('en-GB', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                        </p>
                        {order.customer_email && (
                            <div className="flex items-center gap-1 mt-1">
                                <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
                                <p className="text-xs sm:text-sm text-gray-500 truncate">{order.customer_email}</p>
                            </div>
                        )}
                    </div>

                    {/* Status and total - mobile friendly layout */}
                    <div className="flex flex-row sm:flex-col justify-between sm:items-end">
                        <div className="flex flex-col sm:items-end">
                            <OrderStatus status={order.status} />
                            <p className="font-semibold text-lg sm:text-xl mt-1 sm:mt-2">£{parseFloat(order.total_amount).toFixed(2)}</p>
                        </div>

                        {/* Action buttons - responsive layout */}
                        <div className="flex flex-col sm:flex-row gap-2 mt-2 sm:mt-2">
                            <Link
                                href={`/orders/${order.id}`}
                                className="flex items-center justify-center gap-1 text-xs sm:text-sm text-blue-600 hover:text-blue-800 transition-colors px-2 py-1 rounded border border-blue-200 hover:border-blue-300"
                            >
                                <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="hidden sm:inline">View Details</span>
                                <span className="sm:hidden">View</span>
                            </Link>
                            {canCancel && (
                                <button
                                    onClick={() => setShowCancelModal(true)}
                                    className="flex items-center justify-center gap-1 text-xs sm:text-sm text-red-600 hover:text-red-800 transition-colors px-2 py-1 rounded border border-red-200 hover:border-red-300"
                                >
                                    <X className="w-3 h-3 sm:w-4 sm:h-4" />
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Expand/collapse button */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors text-sm sm:text-base w-full sm:w-auto"
                >
                    {isExpanded ? (
                        <>
                            <ChevronUp className="w-4 h-4" />
                            Hide Details
                        </>
                    ) : (
                        <>
                            <ChevronDown className="w-4 h-4" />
                            Show Details
                        </>
                    )}
                </button>

                {isExpanded && (
                    <div className="mt-4 border-t pt-4">
                        {/* Order Items - Mobile optimized */}
                        <div className="space-y-4 mb-6">
                            <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Items</h4>
                            {order.items?.map((item, index) => (
                                <div key={index} className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-12 h-12 sm:w-16 sm:h-16 relative flex-shrink-0">
                                        <img
                                            src={item.image || '/default-product.jpg'}
                                            alt={item.name}
                                            className="w-full h-full object-cover rounded-md"
                                            onError={(e) => {
                                                e.target.src = '/default-product.jpg';
                                            }}
                                        />
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <h5 className="font-medium text-sm sm:text-base truncate">{item.name}</h5>
                                        <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                                            <p>Size: {item.size} • Qty: {item.quantity}</p>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                                <span>£{parseFloat(item.price).toFixed(2)} each</span>
                                                <span className="hidden sm:inline">•</span>
                                                <span className="font-medium">Total: £{(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Addresses - Mobile responsive grid */}
                        {(billingAddress || shippingAddress) && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 pt-4 border-t">
                                {billingAddress && (
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                            <h5 className="font-semibold text-gray-900 text-sm sm:text-base">Billing Address</h5>
                                        </div>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{formatAddress(billingAddress)}</p>
                                    </div>
                                )}

                                {shippingAddress && (
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <Package className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                            <h5 className="font-semibold text-gray-900 text-sm sm:text-base">Shipping Address</h5>
                                        </div>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{formatAddress(shippingAddress)}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Stripe Session ID for reference */}
                        {order.stripe_session_id && (
                            <div className="pt-4 border-t mt-4">
                                <p className="text-xs text-gray-500 break-all">
                                    Payment ID: {order.stripe_session_id}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <CancelModal
                isOpen={showCancelModal}
                onClose={() => setShowCancelModal(false)}
                onConfirm={handleCancelConfirm}
                orderId={order.id}
            />
        </>
    );
};

const Index = ({ auth, orders }) => {
    // Handle both paginated and non-paginated data
    const orderData = orders?.data || orders || [];
    const paginationData = orders?.data ? orders : null;

    const handleCancelOrder = async (orderId) => {
        router.post(`/orders/${orderId}/cancel`, {}, {
            onSuccess: () => {
                // Order list will automatically refresh
            },
            onError: (errors) => {
                alert('Failed to cancel order. Please try again.');
            }
        });
    };

    return (
        <Layout auth={auth}>
            <div className="max-w-4xl mx-auto py-4 sm:py-8 px-4">
                {/* Header - mobile optimized */}
                <div className="mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Your Orders</h1>
                    <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">Track and manage your orders</p>
                </div>

                {orderData.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 text-center">
                        <Package className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No orders yet</h2>
                        <p className="text-gray-600 mb-4 text-sm sm:text-base">When you place orders, they will appear here.</p>
                        <a
                            href="/"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm sm:text-base"
                        >
                            Start Shopping
                        </a>
                    </div>
                ) : (
                    <>
                        <div className="space-y-4 sm:space-y-6">
                            {orderData.map((order) => (
                                <OrderCard key={order.id} order={order} onCancelOrder={handleCancelOrder} />
                            ))}
                        </div>

                        {/* Pagination - mobile responsive */}
                        {paginationData && (paginationData.next_page_url || paginationData.prev_page_url) && (
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-6 sm:mt-8 space-y-4 sm:space-y-0">
                                <div className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
                                    Showing {paginationData.from} to {paginationData.to} of {paginationData.total} orders
                                </div>
                                <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
                                    {paginationData.prev_page_url && (
                                        <a
                                            href={paginationData.prev_page_url}
                                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-center text-sm sm:text-base"
                                        >
                                            Previous
                                        </a>
                                    )}
                                    {paginationData.next_page_url && (
                                        <a
                                            href={paginationData.next_page_url}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-center text-sm sm:text-base"
                                        >
                                            Next
                                        </a>
                                    )}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </Layout>
    );
};

export default Index;
