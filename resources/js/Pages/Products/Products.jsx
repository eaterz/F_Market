import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import Layout from '../../Layouts/Layout.jsx';
import ProductModal from './ProductModal';
import { addToCart } from '@/utils/cartUtils.js';

export default function Products({ products, category, auth }) {
    const [sortBy, setSortBy] = useState('default');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddToCart = (e) => {
        e.preventDefault();

        if (!selectedSize) {
            alert('Please select a size');
            return;
        }

        try {
            const cartItem = {
                product_id: selectedProduct.id,
                size: selectedSize,
                quantity: 1,
                // Add additional product info for cart display
                name: selectedProduct.name,
                price: selectedProduct.sale_price || selectedProduct.price,
                image: selectedProduct.image
            };

            const updatedCart = addToCart(cartItem);

            // Optional: Dispatch a custom event to notify other components
            window.dispatchEvent(new CustomEvent('cartUpdated', {
                detail: { cart: updatedCart }
            }));

            setIsModalOpen(false);
            setSelectedSize('');
            setSelectedProduct(null);

            // Show success message
            alert('Product added to cart successfully!');
        } catch (error) {
            console.error('Error adding to cart:', error);
            alert('Failed to add item to cart');
        }
    };

    // Rest of your component code remains the same...
    // (keeping the openProductModal, closeModal, sorting logic, and render methods)
    const openProductModal = (product, e) => {
        e.preventDefault(); // Prevent the Link navigation
        setSelectedProduct(product);
        setIsModalOpen(true);
        setSelectedSize('');
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
        setSelectedSize('');
    };

    // Sort products based on selected option
    const sortedProducts = [...products].sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            default:
                return 0;
        }
    });

    return (
        <Layout auth={auth}>
            <Head title={`${category?.name || 'Products'} - Football Shop`} />

            <div>
                {/* Sorting section */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <div className="mb-4 md:mb-0">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
                            {category?.name || 'All Products'}
                        </h1>
                        <p className="text-gray-600 text-lg">
                            {products.length} products found
                        </p>
                    </div>

                    <div className="w-full md:w-64">
                        <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
                            Sort by
                        </label>
                        <select
                            id="sort"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="default">Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name-asc">Name: A to Z</option>
                            <option value="name-desc">Name: Z to A</option>
                        </select>
                    </div>
                </div>

                {/* Products Grid */}
                {products.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-lg shadow-md">
                        <p className="text-3xl text-gray-400 font-light">
                            No products found in this category
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {sortedProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl"
                            >
                                <Link
                                    href={`/product/${product.id}`}
                                    className="block"
                                    onClick={(e) => openProductModal(product, e)}
                                >
                                    <div className="relative pt-[100%] overflow-hidden">
                                        <img
                                            src={product.image || '/default-product.jpg'}
                                            alt={product.name}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300"
                                        />
                                        {product.sale_price && (
                                            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                                Sale
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5">
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 truncate">
                                            {product.name}
                                        </h2>
                                        <div className="flex items-center justify-between">
                                            {product.sale_price ? (
                                                <div>
                                                    <span className="text-red-600 font-bold text-lg mr-3">
                                                        £{product.sale_price.toFixed(2)}
                                                    </span>
                                                    <span className="text-gray-400 line-through">
                                                        £{product.price.toFixed(2)}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-gray-800 font-bold text-lg">
                                                    £{product.price.toFixed(2)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}

                {/* Product Modal */}
                <ProductModal
                    product={selectedProduct}
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    selectedSize={selectedSize}
                    onSizeSelect={setSelectedSize}
                    onAddToCart={handleAddToCart}
                />
            </div>
        </Layout>
    );
}
