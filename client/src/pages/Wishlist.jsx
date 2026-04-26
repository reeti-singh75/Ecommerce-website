import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import api from '../api/axios'
import LoadingSpinner from '../components/LoadingSpinner'

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([])
    const [loading, setLoading] = useState(true)
    const { isAuthenticated } = useSelector(state => state.auth)

    useEffect(() => {
        fetchWishlist()
    }, [])

    const fetchWishlist = async () => {
        try {
            const { data } = await api.get('/users/wishlist')
            setWishlist(data)
        } catch (err) {
            toast.error('Failed to load wishlist')
        } finally {
            setLoading(false)
        }
    }

    const toggleItem = async (productId) => {
        try {
            await api.put(`/users/wishlist/${productId}`)
            setWishlist(prev => prev.filter(item => item._id !== productId))
            toast.success('Removed from wishlist')
        } catch (err) {
            toast.error('Failed to update wishlist')
        }
    }

    if (!isAuthenticated) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <Heart size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold dark:text-white mb-2">Please Login</h2>
                <p className="text-gray-500 dark:text-gray-400">Login to view and manage your wishlist.</p>
            </div>
        )
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    if (wishlist.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <Heart size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold dark:text-white mb-2">Your Wishlist is Empty</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Save items you love for later.</p>
                <Link to="/products" className="btn-primary inline-flex items-center gap-2">Browse Products</Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold dark:text-white mb-8">My Wishlist</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlist.map(product => (
                    <div key={product._id} className="card group">
                        <Link to={`/product/${product._id}`} className="block">
                            <div className="aspect-square bg-gray-100 dark:bg-gray-700 overflow-hidden">
                                <img
                                    src={product.images?.[0] || 'https://via.placeholder.com/400'}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold dark:text-white truncate">{product.name}</h3>
                                <p className="text-primary-600 font-medium mt-1">${product.price?.toFixed(2)}</p>
                            </div>
                        </Link>
                        <div className="px-4 pb-4 flex gap-2">
                            <button
                                onClick={() => toggleItem(product._id)}
                                className="flex-1 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-1"
                            >
                                <Trash2 size={14} /> Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Wishlist

