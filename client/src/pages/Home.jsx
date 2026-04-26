import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowRight, Truck, Shield, Headphones, RotateCcw } from 'lucide-react'
import { fetchFeaturedProducts } from '../store/slices/productSlice'
import ProductCard from '../components/ProductCard'
import LoadingSpinner from '../components/LoadingSpinner'

const Home = () => {
    const dispatch = useDispatch()
    const { featured, loading } = useSelector(state => state.product)

    useEffect(() => {
        dispatch(fetchFeaturedProducts())
    }, [dispatch])

    const features = [
        { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
        { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout' },
        { icon: Headphones, title: '24/7 Support', desc: 'Dedicated support team' },
        { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
    ]

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Discover Amazing Products</h1>
                        <p className="text-lg md:text-xl mb-8 text-primary-100">Shop the latest trends with unbeatable prices and quality you can trust.</p>
                        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                            Shop Now <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-12 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center p-4">
                                <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-3">
                                    <feature.icon size={24} className="text-primary-600 dark:text-primary-400" />
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
                        <Link to="/products" className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                            View All <ArrowRight size={18} />
                        </Link>
                    </div>
                    {loading ? (
                        <div className="flex justify-center py-12"><LoadingSpinner size={40} /></div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featured.map(product => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gray-100 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Join Our Community</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">Sign up today and get exclusive access to deals, new arrivals, and member-only discounts.</p>
                    <Link to="/register" className="inline-block px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
                        Get Started
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home

