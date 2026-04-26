import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { CreditCard, MapPin, Tag, ArrowRight } from 'lucide-react'
import { toast } from 'react-toastify'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { createOrder } from '../store/slices/orderSlice'
import { clearCart, clearLocalCart } from '../store/slices/cartSlice'
import api from '../api/axios'
import LoadingSpinner from '../components/LoadingSpinner'

const stripePromise = loadStripe('pk_test_placeholder')

const CheckoutForm = () => {
    const stripe = useStripe()
    const elements = useElements()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { cart } = useSelector(state => state.cart)
    const { user } = useSelector(state => state.auth)
    const [loading, setLoading] = useState(false)
    const [couponCode, setCouponCode] = useState('')
    const [discount, setDiscount] = useState(0)
    const [shippingAddress, setShippingAddress] = useState({
        street: '', city: '', state: '', zipCode: '', country: 'India'
    })

    const items = cart?.items || []
    const subtotal = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)
    const shipping = subtotal > 100 ? 0 : 10
    const tax = subtotal * 0.18
    const total = subtotal + shipping + tax - discount

    const validateCoupon = async () => {
        if (!couponCode.trim()) return
        try {
            const { data } = await api.post('/coupons/validate', { code: couponCode, orderAmount: subtotal })
            setDiscount(data.discount)
            toast.success(`Coupon applied! You saved $${data.discount.toFixed(2)}`)
        } catch (err) {
            toast.error(err.response?.data?.message || 'Invalid coupon')
            setDiscount(0)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (items.length === 0) {
            toast.error('Your cart is empty')
            return
        }

        setLoading(true)

        try {
            const orderData = {
                items: items.map(item => ({
                    product: item.product._id,
                    name: item.product.name,
                    image: item.product.images?.[0],
                    price: item.product.price,
                    quantity: item.quantity
                })),
                shippingAddress,
                paymentMethod: 'card',
                couponCode: couponCode || undefined
            }

            const result = await dispatch(createOrder(orderData))
            if (createOrder.fulfilled.match(result)) {
                dispatch(clearCart())
                dispatch(clearLocalCart())
                toast.success('Order placed successfully!')
                navigate('/orders')
            } else {
                toast.error(result.payload || 'Failed to place order')
            }
        } catch (err) {
            toast.error('Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold dark:text-white mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Shipping Address */}
                    <div className="card p-6">
                        <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
                            <MapPin size={20} /> Shipping Address
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Street Address"
                                value={shippingAddress.street}
                                onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                                className="input-field md:col-span-2"
                                required
                            />
                            <input
                                type="text"
                                placeholder="City"
                                value={shippingAddress.city}
                                onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                                className="input-field"
                                required
                            />
                            <input
                                type="text"
                                placeholder="State"
                                value={shippingAddress.state}
                                onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                                className="input-field"
                                required
                            />
                            <input
                                type="text"
                                placeholder="ZIP Code"
                                value={shippingAddress.zipCode}
                                onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                                className="input-field"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Country"
                                value={shippingAddress.country}
                                onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>
                    </div>

                    {/* Payment Info (Simulated) */}
                    <div className="card p-6">
                        <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
                            <CreditCard size={20} /> Payment Method
                        </h2>
                        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                            <p className="text-sm text-yellow-800 dark:text-yellow-200">
                                <strong>Note:</strong> This is a demo application. Real payment processing is disabled.
                                Click "Place Order" to simulate a successful order.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div>
                    <div className="card p-6 sticky top-24">
                        <h2 className="text-lg font-bold dark:text-white mb-4">Order Summary</h2>
                        <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                            {items.map(item => (
                                <div key={item._id} className="flex gap-3">
                                    <img src={item.product?.images?.[0]} alt="" className="w-12 h-12 object-cover rounded" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium dark:text-white truncate">{item.product?.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="text-sm font-medium dark:text-white">${((item.product?.price || 0) * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>

                        {/* Coupon */}
                        <div className="flex gap-2 mb-4">
                            <div className="flex-1 relative">
                                <Tag size={16} className="absolute left-3 top-2.5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Coupon code"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                            <button onClick={validateCoupon} className="btn-secondary text-sm">Apply</button>
                        </div>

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
                            {discount > 0 && (
                                <div className="flex justify-between text-green-600">
                                    <span>Discount</span>
                                    <span>-${discount.toFixed(2)}</span>
                                </div>
                            )}
                        </div>
                        <div className="border-t dark:border-gray-700 pt-4 mb-6">
                            <div className="flex justify-between text-xl font-bold dark:text-white">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                        >
                            {loading ? <LoadingSpinner size={18} className="text-white" /> : <><ArrowRight size={18} /> Place Order</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

const Checkout = () => (
    <Elements stripe={stripePromise}>
        <CheckoutForm />
    </Elements>
)

export default Checkout

