import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Package } from 'lucide-react'
import { toast } from 'react-toastify'
import api from '../../api/axios'
import LoadingSpinner from '../../components/LoadingSpinner'

const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']

const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    refunded: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
}

const AdminOrders = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('')

    useEffect(() => {
        fetchOrders()
    }, [filter])

    const fetchOrders = async () => {
        try {
            const params = filter ? { status: filter } : {}
            const { data } = await api.get('/orders/all', { params })
            setOrders(data.orders)
        } catch (err) {
            toast.error('Failed to load orders')
        } finally {
            setLoading(false)
        }
    }

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status })
            toast.success('Order status updated')
            fetchOrders()
        } catch (err) {
            toast.error('Failed to update status')
        }
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <h1 className="text-2xl font-bold dark:text-white">Manage Orders</h1>
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                >
                    <option value="">All Statuses</option>
                    {statusOptions.map(s => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                </select>
            </div>

            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <Package size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">No orders found.</p>
                </div>
            ) : (
                <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr className="text-left text-sm text-gray-500 dark:text-gray-400">
                                    <th className="px-6 py-3">Order ID</th>
                                    <th className="px-6 py-3">Customer</th>
                                    <th className="px-6 py-3">Items</th>
                                    <th className="px-6 py-3">Total</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y dark:divide-gray-700">
                                {orders.map(order => (
                                    <tr key={order._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                        <td className="px-6 py-4 text-sm dark:text-white">#{order._id.slice(-8).toUpperCase()}</td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm font-medium dark:text-white">{order.user?.name}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{order.user?.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm dark:text-white">{order.items?.length}</td>
                                        <td className="px-6 py-4 text-sm font-medium dark:text-white">${order.totalPrice?.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateStatus(order._id, e.target.value)}
                                                className={`text-xs font-medium px-2 py-1 rounded-full border-0 cursor-pointer ${statusColors[order.status]}`}
                                            >
                                                {statusOptions.map(s => (
                                                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <Link to={`/orders/${order._id}`} className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg inline-flex">
                                                <Eye size={16} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminOrders

