import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Package, MapPin, CreditCard } from 'lucide-react'
import { fetchOrderById } from '../store/slices/orderSlice'
import LoadingSpinner from '../components/LoadingSpinner'

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    refunded: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
}

const OrderDetail = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { order, loading } = useSelector(state => state.order)

    useEffect(() => {
        dispatch(fetchOrderById(id))
    }, [dispatch, id])

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>
    if (!order) return <div className="text-center py-20 dark:text-white">Order not found</div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/orders" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-6">
                <ArrowLeft size={18} /> Back to Orders
            </Link>

            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold dark:text-white">Order #{order._id?.slice(-8).toUpperCase()}</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                    {order.status}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Items */}
                    <div className="card p-6">
                        <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
                            <Package size={20} /> Order Items
                        </h2>
                        <div className="space-y-4">
                            {order.items?.map((item, idx) => (
                                <div key={idx} className="flex gap-4 items-center">
                                    <img src={item.image} alt="" className="w-20 h-20 object-cover rounded-lg" />
                                    <div className="flex-1">
                                        <Link to={`/product/${item.product}`} className="font-semibold dark:text-white hover:text-primary-600">
                                            {item.name}
                                        </Link>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-semibold dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Shipping & Payment */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card p-6">
                            <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
                                <MapPin size={20} /> Shipping Address
                            </h2>
                            <div className="text-gray-600 dark:text-gray-300 space-y-1">
                                <p>{order.shippingAddress?.street}</p>
                                <p>{order.shippingAddress?.city}, {order.shippingAddress?.state}</p>
                                <p>{order.shippingAddress?.zipCode}</p>
                                <p>{order.shippingAddress?.country}</p>
                            </div>
                        </div>
                        <div className="card p-6">
                            <h2 className="text-lg font-semibold dark:text-white mb-4 flex items-center gap-2">
                                <CreditCard size={20} /> Payment Info
                            </h2>
                            <div className="text-gray-600 dark:text-gray-300 space-y-1">
                                <p>Method: {order.payment?.method?.toUpperCase()}</p>
                                <p>Status: <span className={order.isPaid ? 'text-green-600' : 'text-yellow-600'}>{order.isPaid ? 'Paid' : 'Pending'}</span></p>
                                {order.paidAt && <p>Paid on: {new Date(order.paidAt).toLocaleDateString()}</p>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div>
                    <div className="card p-6 sticky top-24">
                        <h2 className="text-lg font-bold dark:text-white mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Items</span>
                                <span>${order.itemsPrice?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Shipping</span>
                                <span>${order.shippingPrice?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>Tax</span>
                                <span>${order.taxPrice?.toFixed(2)}</span>
                            </div>
                            {order.discountPrice > 0 && (
                                <div className="flex justify-between text-green-600">
                                    <span>Discount</span>
                                    <span>-${order.discountPrice?.toFixed(2)}</span>
                                </div>
                            )}
                        </div>
                        <div className="border-t dark:border-gray-700 pt-4">
                            <div className="flex justify-between text-xl font-bold dark:text-white">
                                <span>Total</span>
                                <span>${order.totalPrice?.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderDetail

