import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { toast } from 'react-toastify'
import { fetchCart, updateCartItem, removeFromCart } from '../store/slices/cartSlice'
import LoadingSpinner from '../components/LoadingSpinner'

const Cart = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { cart, loading } = useSelector(state => state.cart)
    const { isAuthenticated } = useSelector(state => state.auth)

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(fetchCart())
        }
    }, [dispatch, isAuthenticated])

    const handleUpdateQuantity = (itemId, quantity) => {
        if (quantity < 1) return
        dispatch(updateCartItem({ itemId, quantity }))
    }

    const handleRemove = (itemId) => {
        dispatch(removeFromCart(itemId))
        toast.success('Item removed')
    }

    const subtotal = cart?.items?.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0) || 0
    const shipping = subtotal > 100 ? 0 : 10
    const tax = subtotal * 0.18
    const total = subtotal + shipping + tax

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    if (!cart?.items?.length) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <ShoppingBag size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold dark:text-white mb-2">Your Cart is Empty</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Looks like you haven't added anything yet.</p>
                <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                    Start Shopping <ArrowRight size={18} />
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold dark:text-white mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cart.items.map(item => (
                        <div key={item._id} className="card p-4 flex gap-4 items-center">
                            <img
                                src={item.product?.images?.[0] || 'https://via.placeholder.com/100'}
                                alt={item.product?.name}
                                className="w-24 h-24 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                                <Link to={`/product/${item.product?._id}`} className="font-semibold dark:text-white hover:text-primary-600">
                                    {item.product?.name}
                                </Link>
                                <p className="text-primary-600 font-medium mt-1">${item.product?.price?.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                                    className="p-1 border rounded hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
                                >
                                    <Minus size={14} />
                                </button>
                                <span className="w-8 text-center dark:text-white">{item.quantity}</span>
                                <button
                                    onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                                    className="p-1 border rounded hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
                                >
                                    <Plus size={14} />
                                </button>
                            </div>
                            <p className="font-semibold dark:text-white w-20 text-right">
                                ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                            </p>
                            <button
                                onClick={() => handleRemove(item._id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="card p-6 sticky top-24">
                        <h2 className="text-lg font-bold dark:text-white mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Tax</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="border-t dark:border-gray-700 pt-4 mb-6">
                            <div className="flex justify-between text-lg font-bold dark:text-white">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                        >
                            Proceed to Checkout <ArrowRight size={18} />
                        </button>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
                            {subtotal < 100 ? `Add $${(100 - subtotal).toFixed(2)} more for free shipping!` : 'You get free shipping!'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart

