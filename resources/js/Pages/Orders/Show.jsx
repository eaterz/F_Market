import React from 'react';
import Layout from '../../Layouts/Layout';
import { format } from 'date-fns';
import { ArrowLeft, Package, Mail, MapPin, CreditCard, Calendar } from 'lucide-react';
import { Link } from '@inertiajs/react';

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

const Show = ({ auth, order }) => {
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

    const formatAddressLines = (address) => {
        if (!address) return [];
        return [
            address.line1,
            address.line2,
            `${address.city}, ${address.state} ${address.postal_code}`,
            address.country
        ].filter(Boolean);
    };

    return (
        <Layout auth={auth}>
            <div className="max-w-4xl mx-auto py-4 sm:py-8 px-4">
                {/* Header */}
                <div className="mb-6 sm:mb-8">
                    <Link
                        href="/orders"
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="text-sm sm:text-base">Back to Orders</span>
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                        <div className="flex-1">
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Order #{order.id}</h1>
                            <div className="flex items-start sm:items-center gap-2 mt-2">
                                <Calendar className="w-4 h-4 text-gray-500 mt-0.5 sm:mt-0 flex-shrink-0" />
                                <p className="text-sm sm:text-base text-gray-600 leading-tight">
                                    Placed on {format(new Date(order.created_at), 'MMM d, yyyy')} at {format(new Date(order.created_at), 'h:mm a')}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-row sm:flex-col sm:text-right items-center sm:items-end gap-3 sm:gap-2">
                            <OrderStatus status={order.status} />
                            <p className="text-xl sm:text-2xl font-bold text-gray-900">
                                £{parseFloat(order.total_amount).toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Items */}
                        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Order Items</h2>
                            <div className="space-y-4">
                                {order.items?.map((item, index) => (
                                    <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 relative flex-shrink-0 mx-auto sm:mx-0">
                                            <img
                                                src={item.image || '/default-product.jpg'}
                                                alt={item.name}
                                                className="w-full h-full object-cover rounded-md"
                                                onError={(e) => {
                                                    e.target.src = '/default-product.jpg';
                                                }}
                                            />
                                        </div>
                                        <div className="flex-grow text-center sm:text-left">
                                            <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{item.name}</h3>
                                            <div className="text-xs sm:text-sm text-gray-600 mt-1 space-y-0.5">
                                                <p>Size: <span className="font-medium">{item.size}</span></p>
                                                <p>Quantity: <span className="font-medium">{item.quantity}</span></p>
                                                <p>Price: <span className="font-medium">£{parseFloat(item.price).toFixed(2)} each</span></p>
                                            </div>
                                        </div>
                                        <div className="text-center sm:text-right w-full sm:w-auto">
                                            <p className="text-base sm:text-lg font-semibold text-gray-900">
                                                £{(parseFloat(item.price) * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Total */}
                            <div className="border-t mt-6 pt-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-base sm:text-lg font-semibold text-gray-900">Order Total</span>
                                    <span className="text-lg sm:text-xl font-bold text-gray-900">
                                        £{parseFloat(order.total_amount).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Customer Info */}
                        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
                            {order.customer_email && (
                                <div className="flex items-start gap-2 mb-3">
                                    <Mail className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-xs sm:text-sm text-gray-600 break-all">{order.customer_email}</span>
                                </div>
                            )}

                            {order.stripe_session_id && (
                                <div className="flex items-start gap-2">
                                    <CreditCard className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                                    <div className="min-w-0 flex-1">
                                        <span className="text-xs text-gray-500 block">
                                            Payment ID:
                                            <span className="block sm:inline sm:ml-1 break-all">
                                                {order.stripe_session_id.substring(0, 20)}...
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Billing Address */}
                        {billingAddress && (
                            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-gray-500 flex-shrink-0" />
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">Billing Address</h3>
                                </div>
                                <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                                    {formatAddressLines(billingAddress).map((line, index) => (
                                        <p key={index} className="break-words">{line}</p>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Shipping Address */}
                        {shippingAddress && (
                            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <Package className="w-4 sm:w-5 h-4 sm:h-5 text-gray-500 flex-shrink-0" />
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">Shipping Address</h3>
                                </div>
                                <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                                    {formatAddressLines(shippingAddress).map((line, index) => (
                                        <p key={index} className="break-words">{line}</p>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Show;
