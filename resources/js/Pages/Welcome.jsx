import { Link } from '@inertiajs/react';
import Layout from '../Layouts/Layout';

export default function Welcome({ auth }) {
    return (
        <Layout auth={auth}>
            <div className="relative h-[600px] bg-cover bg-center"
                 style={{backgroundImage: `url('https://www.prodirectsport.com/-/media/prodirect/project/en/soccer/billboards/hero-banner/boots/adidas/herobannerdcopadb.jpg')`}}>
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center">
                    <div className="px-4 sm:px-6 lg:px-8 text-white">
                        <div className="sm:text-center lg:text-left max-w-2xl">
                            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                                <span className="block">Premium Football</span>
                                <span className="block text-blue-400">Equipment & Gear</span>
                            </h1>
                            <p className="mt-3 text-base text-white sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                Quality football equipment for players of all levels. From boots to training wear, we've
                                got everything you need.
                            </p>
                            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                <div className="rounded-md shadow">
                                    <Link
                                        href={route('products.index', { id: 1 })}
                                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                                    >
                                        Shop Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Categories */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
                        Our Categories
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Football Boots Card */}
                        <Link href={route('products.index', { id: 1 })} className="group">
                            <div
                                className="relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                                <img
                                    src="https://www.prodirectsport.com/-/media/prodirect/project/en/soccer/tabs---new/featured/boots/other-brands/diadora-x-amo-lockup.gif"
                                    alt="Football Boots" className="w-full h-96 object-cover"/>
                                <div
                                    className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black to-transparent">
                                    <h3 className="text-xl font-bold text-white">Football Boots</h3>
                                    <p className="text-gray-200">Professional grade boots for every surface</p>
                                </div>
                            </div>
                        </Link>

                        {/* Footballs Card */}
                        <Link href={route('products.index', { id: 2 })} className="group">
                            <div
                                className="relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                                <img
                                    src="https://www.prodirectsport.com/-/media/prodirect/project/en/soccer/tabs---new/standard/equipment/footballs/adidas/tab--adidas-roteiro-ball-200324.jpg"
                                    alt="Footballs" className="w-full h-96 object-cover"/>
                                <div
                                    className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black to-transparent">
                                    <h3 className="text-xl font-bold text-white">Footballs</h3>
                                    <p className="text-gray-200">Match and training balls</p>
                                </div>
                            </div>
                        </Link>

                        {/* Football Wear Card */}
                        <Link href={route('products.index', { id: 5 })} className="group">
                            <div
                                className="relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                                <img
                                    src="https://www.prodirectsport.com/-/media/prodirect/project/en/soccer/tabs---new/standard/sale/generic-sale/tab-sale-accessories-180621.jpg"
                                    alt="Football Wear" className="w-full h-96 object-cover"/>
                                <div
                                    className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black to-transparent">
                                    <h3 className="text-xl font-bold text-white">Football Wear</h3>
                                    <p className="text-gray-200">Training and match day clothing</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>


            {/* Benefits Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {/* Free Delivery */}
                        <div className="p-6">
                            <div className="text-blue-600 text-4xl mb-4">🚚</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Free Delivery</h3>
                            <p className="text-gray-600">On orders over £50</p>
                        </div>

                        {/* Secure Payment */}
                        <div className="p-6">
                            <div className="text-green-600 text-4xl mb-4">🔒</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Payment</h3>
                            <p className="text-gray-600">100% secure payment</p>
                        </div>

                        {/* Quality Guarantee */}
                        <div className="p-6">
                            <div className="text-green-600 text-4xl mb-4">✨</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Guarantee</h3>
                            <p className="text-gray-600">30-day return policy</p>
                        </div>
                    </div>
                </div>
            </div>

        </Layout>
    );
}
