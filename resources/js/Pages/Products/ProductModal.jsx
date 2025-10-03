import React, { useState } from 'react';

// SVG Icon components
const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6"/>
    </svg>
);

const ChevronUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6"/>
    </svg>
);

export default function ProductModal({
                                         product,
                                         isOpen,
                                         onClose,
                                         selectedSize,
                                         onSizeSelect,
                                         onAddToCart
                                     }) {
    const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
    const sizes = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];

    if (!isOpen || !product) return null;

    const toggleDescription = () => {
        setIsDescriptionOpen(!isDescriptionOpen);
    };

    const handleSizeSelect = (size) => {
        console.log('Size selected:', size);
        onSizeSelect(size);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative flex flex-col">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10 bg-white rounded-full p-1 shadow-md"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Scrollable Content Container */}
                <div className="overflow-y-auto flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 min-h-full">
                        {/* Left Column - Single Image */}
                        <div className="bg-gray-50 flex items-center justify-center">
                            <div className="w-full h-64 md:h-96 lg:h-[500px] flex items-center justify-center p-4">
                                <img
                                    src={product.image || '/default-product.jpg'}
                                    alt={product.name}
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        </div>

                        {/* Right Column - Product Details */}
                        <div className="p-6 md:p-8 flex flex-col">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                                {product.name}
                            </h2>

                            <div className="mb-6 md:mb-8">
                                {product.sale_price ? (
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span className="text-red-600 font-bold text-2xl md:text-3xl">
                                            £{product.sale_price.toFixed(2)}
                                        </span>
                                        <span className="text-gray-400 line-through text-lg md:text-xl">
                                            £{product.price.toFixed(2)}
                                        </span>
                                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                                            {Math.round((1 - product.sale_price / product.price) * 100)}% OFF
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-gray-800 font-bold text-2xl md:text-3xl">
                                        £{product.price.toFixed(2)}
                                    </span>
                                )}
                            </div>

                            {/* Description Accordion */}
                            <div className="mb-6 md:mb-8 border rounded-lg overflow-hidden">
                                <button
                                    onClick={toggleDescription}
                                    className="w-full px-4 py-3 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
                                >
                                    <span className="font-semibold text-gray-800">Description</span>
                                    {isDescriptionOpen ? (
                                        <ChevronUpIcon />
                                    ) : (
                                        <ChevronDownIcon />
                                    )}
                                </button>
                                {isDescriptionOpen && (
                                    <div className="p-4 bg-white">
                                        <p className="text-gray-600 leading-relaxed">
                                            {product.description || 'No description available.'}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Size Selection */}
                            <div className="mb-6 md:mb-8">
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Select Size
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => handleSizeSelect(size)}
                                            className={`py-2 md:py-3 px-2 md:px-4 text-sm font-medium rounded-lg transition-all
                                                ${selectedSize === size
                                                ? 'bg-blue-600 text-white shadow-lg scale-105'
                                                : 'bg-gray-50 text-gray-800 hover:bg-gray-100'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    onAddToCart(e);
                                }}
                                disabled={!selectedSize}
                                className={`w-full py-3 md:py-4 px-6 rounded-lg font-semibold transition-all transform
                                    ${!selectedSize
                                    ? 'bg-gray-300 cursor-not-allowed'
                                    : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02] shadow-lg hover:shadow-xl active:scale-95'
                                }`}
                            >
                                {!selectedSize ? 'Please Select Size' : 'Add to Cart'}
                            </button>

                            {/* Add some bottom padding for mobile */}
                            <div className="h-4 md:h-0"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
