import { Link } from 'react-router-dom'
import { Star, Heart, ShoppingCart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { addToLocalCart } from '../store/slices/cartSlice'
import { toast } from 'react-toastify'

const ProductCard = ({ product }) => {
    const dispatch = useDispatch()
    const { isAuthenticated } = useSelector(state => state.auth)

    const handleAddToCart = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (isAuthenticated) {
            import('../store/slices/cartSlice').then(({ addToCart }) => {
                dispatch(addToCart({ productId: product._id, quantity: 1 }))
                toast.success('Added to cart')
            })
        } else {
            dispatch(addToLocalCart({ product, quantity: 1 }))
            toast.success('Added to cart')
        }
    }

    return (
        <div className="card group relative">
            <Link to={`/product/${product._id}`} className="block">
                <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
                    <img
                        src={product.images?.[0] || 'https://via.placeholder.com/400'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.comparePrice > 0 && product.comparePrice > product.price && (
                        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                            {Math.round((1 - product.price / product.comparePrice) * 100)}% OFF
                        </span>
                    )}
                </div>
                <div className="p-4">
                    <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">{product.category?.name || 'Category'}</p>
                    <h3 className="font-semibold text-gray-900 dark:text-white mt-1 truncate">{product.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{product.ratings?.average || 0} ({product.numReviews || 0})</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price?.toFixed(2)}</span>
                        {product.comparePrice > 0 && (
                            <span className="text-sm text-gray-400 line-through">${product.comparePrice?.toFixed(2)}</span>
                        )}
                    </div>
                </div>
            </Link>
            <button
                onClick={handleAddToCart}
                className="absolute bottom-4 right-4 p-2 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-colors opacity-0 group-hover:opacity-100"
            >
                <ShoppingCart size={18} />
            </button>
        </div>
    )
}

export default ProductCard

