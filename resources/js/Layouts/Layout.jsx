import { Link } from '@inertiajs/react';
import { useState } from 'react';
import CustomerService from '../Components/CustomerService.jsx';

export default function Layout({ auth, children }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navigation Bar */}
            <nav className="bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Left side - Logo */}
                        <div className="flex items-center">
                            <Link href="/" className="flex items-center">
                                <span className="text-white text-xl font-bold">Football Shop</span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-8">
                            <Link
                                href={route('products.index', { id: 1 })}
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Football Boots
                            </Link>
                            <Link
                                href={route('products.index', { id: 2 })}
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Football
                            </Link>
                            <Link
                                href={route('products.index', { id: 3 })}
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Shin Pads
                            </Link>
                            <Link
                                href={route('products.index', { id: 4 })}
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Base Layer
                            </Link>
                            <Link
                                href={route('products.index', { id: 5 })}
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                            >
                                Football Wear
                            </Link>
                        </div>

                        {/* Right side - Cart and Auth (Desktop) */}
                        <div className="hidden lg:flex items-center space-x-4">
                            {/* Shopping Cart */}
                            <Link href="/cart" className="text-white hover:text-blue-200 relative">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </Link>

                            {auth?.user ? (
                                <div className="flex items-center space-x-4">
                                    {auth.user.role === 'admin' ? (
                                        <Link
                                            href="/profile"
                                            className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                                        >
                                            My Account
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                href="/profile"
                                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                                            >
                                                My Account
                                            </Link>
                                            <Link
                                                href="/orders"
                                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                                            >
                                                Orders
                                            </Link>
                                        </>
                                    )}
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                                    >
                                        Logout
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link
                                        href="/login"
                                        className="text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-full font-medium text-sm"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile menu button and cart */}
                        <div className="lg:hidden flex items-center space-x-3">
                            {/* Mobile Cart */}
                            <Link href="/cart" className="text-white hover:text-blue-200 relative">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </Link>

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-white hover:text-blue-200 focus:outline-none focus:text-blue-200"
                                aria-label="Toggle mobile menu"
                            >
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {mobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden border-t border-blue-600">
                            <div className="px-2 pt-2 pb-3 space-y-1">
                                {/* Product Categories */}
                                <Link
                                    href={route('products.index', { id: 1 })}
                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Football Boots
                                </Link>
                                <Link
                                    href={route('products.index', { id: 2 })}
                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Football
                                </Link>
                                <Link
                                    href={route('products.index', { id: 3 })}
                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Shin Pads
                                </Link>
                                <Link
                                    href={route('products.index', { id: 4 })}
                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Base Layer
                                </Link>
                                <Link
                                    href={route('products.index', { id: 5 })}
                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Football Wear
                                </Link>

                                {/* Divider */}
                                <div className="border-t border-blue-600 my-2"></div>

                                {/* Auth Links */}
                                {auth?.user ? (
                                    <>
                                        {auth.user.role === 'admin' ? (
                                            <Link
                                                href="/profile"
                                                className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                My Account
                                            </Link>
                                        ) : (
                                            <>
                                                <Link
                                                    href="/profile"
                                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    My Account
                                                </Link>
                                                <Link
                                                    href="/orders"
                                                    className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    Orders
                                                </Link>
                                            </>
                                        )}
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Logout
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="text-white hover:text-blue-200 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="bg-white text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-md text-base font-medium mx-3 text-center"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gradient-to-tr from-blue-800 to-blue-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        <div className="text-center sm:text-left">
                            <h3 className="text-lg font-bold mb-4">About Us</h3>
                            <p className="text-blue-200 text-sm">Your one-stop shop for quality football equipment and gear.</p>
                        </div>
                        <div className="text-center sm:text-left">
                            <h3 className="text-lg font-bold mb-4">Categories</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link
                                        href={route('products.index', { id: 1 })}
                                        className="text-blue-200 hover:text-white text-sm"
                                    >
                                        Football Boots
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={route('products.index', { id: 2 })}
                                        className="text-blue-200 hover:text-white text-sm"
                                    >
                                        Football
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={route('products.index', { id: 3 })}
                                        className="text-blue-200 hover:text-white text-sm"
                                    >
                                        Shin Pads
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={route('products.index', { id: 4 })}
                                        className="text-blue-200 hover:text-white text-sm"
                                    >
                                        Base Layer
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={route('products.index', { id: 5 })}
                                        className="text-blue-200 hover:text-white text-sm"
                                    >
                                        Football Wear
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="text-center sm:text-left">
                            <CustomerService/>
                        </div>
                        <div className="text-center sm:text-left">
                            <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
                            <div className="flex justify-center sm:justify-start space-x-4">
                                <a href="#" className="text-blue-200 hover:text-white text-sm">Twitter</a>
                                <a href="#" className="text-blue-200 hover:text-white text-sm">Facebook</a>
                                <a href="#" className="text-blue-200 hover:text-white text-sm">Instagram</a>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-blue-700 text-center text-blue-300">
                        <p className="text-sm">&copy; {new Date().getFullYear()} Football Shop. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
