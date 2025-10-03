import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminLayout({ auth, children }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navigation Bar */}
            <nav className="bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Left side - Logo */}
                        <div className="flex items-center">
                            <Link href="/admin" className="flex items-center">
                                <span className="text-white text-lg sm:text-xl font-bold">Football Shop</span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Link
                                href={route('admin.create')}
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md transition-colors"
                            >
                                Create
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="text-white hover:text-blue-200 px-3 py-2 rounded-md transition-colors"
                            >
                                Logout
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-white hover:text-blue-200 focus:outline-none focus:text-blue-200 p-2"
                                aria-label="Toggle menu"
                            >
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    {isMenuOpen ? (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    ) : (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation Menu */}
                    <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
                        <div className="px-2 pt-2 pb-3 space-y-1 border-t border-blue-600">
                            <Link
                                href={route('admin.create')}
                                className="block text-white hover:text-blue-200 hover:bg-blue-600 px-3 py-2 rounded-md transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Create
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="block w-full text-left text-white hover:text-blue-200 hover:bg-blue-600 px-3 py-2 rounded-md transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gradient-to-tr from-blue-800 to-blue-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-center">
                    <p className="text-blue-300 text-sm sm:text-base">
                        &copy; {new Date().getFullYear()} Football Shop. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
