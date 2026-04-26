import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ShoppingBag, Users, Package, DollarSign, TrendingUp } from 'lucide-react'
import api from '../../api/axios'
import LoadingSpinner from '../../components/LoadingSpinner'

const AdminDashboard = () => {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const { user } = useSelector(state => state.auth)

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const { data } = await api.get('/admin/dashboard')
            setStats(data)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold dark:text-white mb-2">Admin Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">Welcome back, {user?.name}</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Total Orders</p>
                            <p className="text-2xl font-bold dark:text-white mt-1">{stats?.totalOrders}</p>
                        </div>
                        <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                            <ShoppingBag className="text-blue-600 dark:text-blue-400" size={24} />
                        </div>
                    </div>
                </div>
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
                            <p className="text-2xl font-bold dark:text-white mt-1">{stats?.totalUsers}</p>
                        </div>
                        <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                            <Users className="text-green-600 dark:text-green-400" size={24} />
                        </div>
                    </div>
                </div>
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Products</p>
                            <p className="text-2xl font-bold dark:text-white mt-1">{stats?.totalProducts}</p>
                        </div>
                        <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                            <Package className="text-purple-600 dark:text-purple-400" size={24} />
                        </div>
                    </div>
                </div>
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
                            <p className="text-2xl font-bold dark:text-white mt-1">${stats?.totalRevenue?.toFixed(2)}</p>
                        </div>
                        <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                            <DollarSign className="text-yellow-600 dark:text-yellow-400" size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="card p-6">
                    <h2 className="text-lg font-semibold dark:text-white mb-4">Orders by Status</h2>
                    <div className="space-y-3">
                        {stats?.ordersByStatus?.map(status => (
                            <div key={status._id} className="flex items-center justify-between">
                                <span className="capitalize dark:text-gray-300">{status._id}</span>
                                <div className="flex items-center gap-3">
                                    <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary-600 rounded-full"
                                            style={{ width: `${(status.count / stats.totalOrders) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-medium dark:text-white w-8">{status.count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card p-6">
                    <h2 className="text-lg font-semibold dark:text-white mb-4">Recent Revenue</h2>
                    <div className="space-y-3">
                        {stats?.revenueByMonth?.map((month, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                                <span className="dark:text-gray-300">{month._id.month}/{month._id.year}</span>
                                <span className="font-medium dark:text-white">${month.revenue.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Orders */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold dark:text-white">Recent Orders</h2>
                    <Link to="/admin/orders" className="text-primary-600 hover:text-primary-700 text-sm font-medium">View All</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
                                <th className="pb-3">Order ID</th>
                                <th className="pb-3">Customer</th>
                                <th className="pb-3">Total</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats?.recentOrders?.map(order => (
                                <tr key={order._id} className="border-b dark:border-gray-700 last:border-0">
                                    <td className="py-3 text-sm dark:text-white">#{order._id.slice(-8).toUpperCase()}</td>
                                    <td className="py-3 text-sm dark:text-white">{order.user?.name}</td>
                                    <td className="py-3 text-sm dark:text-white">${order.totalPrice?.toFixed(2)}</td>
                                    <td className="py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${order.status === 'delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                                order.status === 'shipped' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                                                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                                        'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-3 text-sm text-gray-500 dark:text-gray-400">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard

