import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Package, ChevronRight } from 'lucide-react'
import { fetchMyOrders } from '../store/slices/orderSlice'
import LoadingSpinner from '../components/LoadingSpinner'

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    refunded: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
}

const OrderHistory = () => {
    const dispatch = useDispatch()
    const { orders, loading } = useSelector(state => state.order)

    useEffect(() => {
        dispatch(fetchMyOrders())
    }, [dispatch])

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    if (orders.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <Package size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h2 className="text-2xl font-bold dark:text-white mb-2">No Orders Yet</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6">You haven't placed any orders yet.</p>
                <Link to="/products" className="btn-primary inline-flex items-center gap-2">Start Shopping</Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold dark:text-white mb-8">My Orders</h1>
            <div className="space-y-4">
                {orders.map(order => (
                    <Link key={order._id} to={`/orders/${order._id}`} className="card p-6 block hover:shadow-lg transition-shadow">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="font-semibold dark:text-white">Order #{order._id.slice(-8).toUpperCase()}</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {new Date(order.createdAt).toLocaleDateString()} • {order.items?.length} item(s)
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-lg font-bold dark:text-white">${order.totalPrice?.toFixed(2)}</span>
                                <ChevronRight size={20} className="text-gray-400" />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            {order.items?.slice(0, 3).map((item, idx) => (
                                <img key={idx} src={item.image} alt="" className="w-12 h-12 object-cover rounded" />
                            ))}
                            {order.items?.length > 3 && (
                                <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
                                    +{order.items.length - 3}
                                </div>
                            )}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default OrderHistory

