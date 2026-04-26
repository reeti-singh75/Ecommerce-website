import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Star, Heart, ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react'
import { toast } from 'react-toastify'
import { fetchProductById } from '../store/slices/productSlice'
import { addToCart, addToLocalCart } from '../store/slices/cartSlice'
import LoadingSpinner from '../components/LoadingSpinner'
import api from '../api/axios'

const ProductDetail = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { product, loading } = useSelector(state => state.product)
    const { isAuthenticated } = useSelector(state => state.auth)
    const [quantity, setQuantity] = useState(1)
    const [reviews, setReviews] = useState([])
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
    const [activeImage, setActiveImage] = useState(0)

    useEffect(() => {
        dispatch(fetchProductById(id))
        fetchReviews()
    }, [dispatch, id])

    const fetchReviews = async () => {
        try {
            const { data } = await api.get(`/reviews/product/${id}`)
            setReviews(data)
        } catch (err) {
            console.error(err)
        }
    }

    const handleAddToCart = () => {
        if (isAuthenticated) {
            dispatch(addToCart({ productId: id, quantity }))
            toast.success('Added to cart')
        } else {
            dispatch(addToLocalCart({ product, quantity }))
            toast.success('Added to cart')
        }
    }

    const handleSubmitReview = async (e) => {
        e.preventDefault()
        if (!isAuthenticated) {
            toast.error('Please login to write a review')
            return
        }
        try {
            await api.post('/reviews', { productId: id, ...reviewForm })
            toast.success('Review submitted')
            setReviewForm({ rating: 5, comment: '' })
            fetchReviews()
            dispatch(fetchProductById(id))
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to submit review')
        }
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>
    if (!product) return <div className="text-center py-20">Product not found</div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/products" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-6">
                <ArrowLeft size={18} /> Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Images */}
                <div>
                    <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden mb-4">
                        <img
                            src={product.images?.[activeImage] || 'https://via.placeholder.com/600'}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {product.images?.length > 1 && (
                        <div className="flex gap-2">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${activeImage === idx ? 'border-primary-600' : 'border-transparent'}`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div>
                    <p className="text-primary-600 font-medium">{product.category?.name}</p>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{product.name}</h1>
                    <div className="flex items-center gap-2 mt-3">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star
                                    key={star}
                                    size={18}
                                    className={star <= Math.round(product.ratings?.average || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                                />
                            ))}
                        </div>
                        <span className="text-gray-500 dark:text-gray-400">({product.numReviews || 0} reviews)</span>
                    </div>

                    <div className="flex items-center gap-3 mt-4">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">${product.price?.toFixed(2)}</span>
                        {product.comparePrice > 0 && (
                            <span className="text-xl text-gray-400 line-through">${product.comparePrice?.toFixed(2)}</span>
                        )}
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mt-6 leading-relaxed">{product.description}</p>

                    <div className="mt-6">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Brand: <span className="text-gray-900 dark:text-white font-medium">{product.brand}</span></p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Availability: <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>{product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-4 mt-8">
                        <div className="flex items-center border rounded-lg dark:border-gray-600">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700"><Minus size={16} /></button>
                            <span className="px-4 font-medium dark:text-white">{quantity}</span>
                            <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700"><Plus size={16} /></button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ShoppingCart size={20} /> Add to Cart
                        </button>
                        <button className="p-3 border rounded-lg hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700 dark:text-white">
                            <Heart size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews */}
            <div className="border-t dark:border-gray-700 pt-8">
                <h2 className="text-2xl font-bold dark:text-white mb-6">Customer Reviews</h2>

                {isAuthenticated && (
                    <form onSubmit={handleSubmitReview} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8">
                        <h3 className="font-semibold dark:text-white mb-4">Write a Review</h3>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Rating</label>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                                    >
                                        <Star
                                            size={24}
                                            className={star <= reviewForm.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Comment</label>
                            <textarea
                                value={reviewForm.comment}
                                onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                rows="3"
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary">Submit Review</button>
                    </form>
                )}

                <div className="space-y-4">
                    {reviews.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400">No reviews yet. Be the first to review!</p>
                    ) : (
                        reviews.map(review => (
                            <div key={review._id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-sm">
                                            {review.user?.name?.[0] || 'U'}
                                        </div>
                                        <span className="font-medium dark:text-white">{review.user?.name}</span>
                                    </div>
                                    <span className="text-sm text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex mb-2">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <Star
                                            key={star}
                                            size={14}
                                            className={star <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                                        />
                                    ))}
                                </div>
                                <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductDetail

