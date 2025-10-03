import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => onClose()}
        >
            <div
                className="bg-white text-black rounded-lg w-full max-w-2xl mx-4"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-100 rounded-full"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6 max-h-[80vh] overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
};

const SizeGuideContent = () => {
    const [guideType, setGuideType] = React.useState('clothing');

    const clothingSizeTable = (
        <table className="w-full border-collapse">
            <thead>
            <tr className="bg-gray-50">
                <th className="border p-2">Size</th>
                <th className="border p-2">Chest (cm)</th>
                <th className="border p-2">Waist (cm)</th>
                <th className="border p-2">Hip (cm)</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td className="border p-2 text-center">S</td>
                <td className="border p-2 text-center">86-91</td>
                <td className="border p-2 text-center">71-76</td>
                <td className="border p-2 text-center">86-91</td>
            </tr>
            <tr>
                <td className="border p-2 text-center">M</td>
                <td className="border p-2 text-center">91-97</td>
                <td className="border p-2 text-center">76-81</td>
                <td className="border p-2 text-center">91-97</td>
            </tr>
            <tr>
                <td className="border p-2 text-center">L</td>
                <td className="border p-2 text-center">97-102</td>
                <td className="border p-2 text-center">81-86</td>
                <td className="border p-2 text-center">97-102</td>
            </tr>
            </tbody>
        </table>
    );

    const footwearSizeTable = (
        <table className="w-full border-collapse">
            <thead>
            <tr className="bg-gray-50">
                <th className="border p-2">UK</th>
                <th className="border p-2">EU</th>
                <th className="border p-2">US</th>
                <th className="border p-2">CM</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td className="border p-2 text-center">6</td>
                <td className="border p-2 text-center">39</td>
                <td className="border p-2 text-center">7</td>
                <td className="border p-2 text-center">24.5</td>
            </tr>
            <tr>
                <td className="border p-2 text-center">7</td>
                <td className="border p-2 text-center">40</td>
                <td className="border p-2 text-center">8</td>
                <td className="border p-2 text-center">25.5</td>
            </tr>
            <tr>
                <td className="border p-2 text-center">8</td>
                <td className="border p-2 text-center">41</td>
                <td className="border p-2 text-center">9</td>
                <td className="border p-2 text-center">26.5</td>
            </tr>
            </tbody>
        </table>
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-4 mb-6">
                <div className="font-medium">Select size guide:</div>
                <select
                    value={guideType}
                    onChange={(e) => setGuideType(e.target.value)}
                    className="border rounded-md px-5 py-1.5 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                    <option value="clothing">Clothing Sizes</option>
                    <option value="footwear">Footwear Sizes</option>
                </select>
            </div>

            <p className="mb-4">Find your perfect fit with our size guide:</p>

            {guideType === 'clothing' ? clothingSizeTable : footwearSizeTable}

            <p className="mt-4 text-sm text-gray-600">
                {guideType === 'clothing'
                    ? "Measurements are body measurements, not garment measurements. For a comfortable fit, we recommend measuring yourself over your underwear."
                    : "If you're between sizes, we recommend going up a size. For the most accurate fit, measure your foot length in centimeters."
                }
            </p>
        </div>
    );
};

export const CustomerServiceModals = () => {
    const [activeModal, setActiveModal] = React.useState(null);

    const modals = {
        shipping: {
            title: "Shipping Information",
            content: (
                <div className="space-y-4">
                    <section>
                        <h3 className="font-semibold text-lg mb-2">Delivery Options</h3>
                        <p>We offer several shipping methods:</p>
                        <ul className="list-disc ml-6 mt-2">
                            <li>Standard Delivery (3-5 business days) - £4.99</li>
                            <li>Express Delivery (1-2 business days) - £8.99</li>
                            <li>Free shipping on orders over £50</li>
                        </ul>
                    </section>
                    <section>
                        <h3 className="font-semibold text-lg mb-2">Tracking Your Order</h3>
                        <p>Once your order is dispatched, you'll receive a confirmation email with tracking information.</p>
                    </section>
                </div>
            )
        },
        returns: {
            title: "Returns Policy",
            content: (
                <div className="space-y-4">
                    <section>
                        <h3 className="font-semibold text-lg mb-2">Return Policy</h3>
                        <p>We accept returns within 30 days of purchase. Items must be:</p>
                        <ul className="list-disc ml-6 mt-2">
                            <li>Unworn and in original condition</li>
                            <li>Include all original tags and packaging</li>
                            <li>Accompanied by proof of purchase</li>
                        </ul>
                    </section>
                    <section>
                        <h3 className="font-semibold text-lg mb-2">Refund Process</h3>
                        <p>Refunds will be processed within 5-7 business days of receiving your return.</p>
                    </section>
                </div>
            )
        },
        sizeGuide: {
            title: "Size Guide",
            content: <SizeGuideContent />
        },
        contact: {
            title: "Contact Us",
            content: (
                <div className="space-y-4">
                    <section>
                        <h3 className="font-semibold text-lg mb-2">Get in Touch</h3>
                        <p className="mb-4">We're here to help! Reach out to us through any of these channels:</p>
                        <ul className="space-y-3">
                            <li className="flex items-center">
                                <span className="font-medium mr-2">Email:</span>
                                <a href="mailto:support@example.com" className="text-blue-600 hover:text-blue-800">
                                    support@example.com
                                </a>
                            </li>
                            <li className="flex items-center">
                                <span className="font-medium mr-2">Phone:</span>
                                <a href="tel:+441234567890" className="text-blue-600 hover:text-blue-800">
                                    +44 (0) 123 456 7890
                                </a>
                            </li>
                            <li>
                                <span className="font-medium">Hours:</span>
                                <p className="mt-1">Monday - Friday: 9:00 AM - 5:00 PM GMT</p>
                            </li>
                        </ul>
                    </section>
                </div>
            )
        }
    };

    return (
        <>
            <h3 className="text-lg font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2">
                <li>
                    <button
                        onClick={() => setActiveModal('shipping')}
                        className="text-blue-200 hover:text-white"
                    >
                        Shipping Info
                    </button>
                </li>
                <li>
                    <button
                        onClick={() => setActiveModal('returns')}
                        className="text-blue-200 hover:text-white"
                    >
                        Returns Policy
                    </button>
                </li>
                <li>
                    <button
                        onClick={() => setActiveModal('sizeGuide')}
                        className="text-blue-200 hover:text-white"
                    >
                        Size Guide
                    </button>
                </li>
                <li>
                    <button
                        onClick={() => setActiveModal('contact')}
                        className="text-blue-200 hover:text-white"
                    >
                        Contact Us
                    </button>
                </li>
            </ul>

            {Object.entries(modals).map(([key, modal]) => (
                <Modal
                    key={key}
                    isOpen={activeModal === key}
                    onClose={() => setActiveModal(null)}
                    title={modal.title}
                >
                    {modal.content}
                </Modal>
            ))}
        </>
    );
};

export default CustomerServiceModals;
