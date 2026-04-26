import { useEffect, useState } from 'react'
import { Plus, Trash2, X, Percent, DollarSign } from 'lucide-react'
import { toast } from 'react-toastify'
import api from '../../api/axios'
import LoadingSpinner from '../../components/LoadingSpinner'

const AdminCoupons = () => {
    const [coupons, setCoupons] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
        code: '', discountType: 'percentage', discountValue: '',
        minOrderAmount: '', maxDiscount: '', expiryDate: '',
        usageLimit: '', isActive: true
    })

    useEffect(() => {
        fetchCoupons()
    }, [])

    const fetchCoupons = async () => {
        try {
            const { data } = await api.get('/coupons')
            setCoupons(data)
        } catch (err) {
            toast.error('Failed to load coupons')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await api.post('/coupons', {
                ...formData,
                code: formData.code.toUpperCase(),
                discountValue: Number(formData.discountValue),
                minOrderAmount: Number(formData.minOrderAmount) || 0,
                maxDiscount: Number(formData.maxDiscount) || 0,
                usageLimit: Number(formData.usageLimit) || 0
            })
            toast.success('Coupon created')
            setShowForm(false)
            setFormData({ code: '', discountType: 'percentage', discountValue: '', minOrderAmount: '', maxDiscount: '', expiryDate: '', usageLimit: '', isActive: true })
            fetchCoupons()
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create coupon')
        }
    }

    const handleDelete = async (id) => {
        if (!confirm('Delete this coupon?')) return
        try {
            await api.delete(`/coupons/${id}`)
            toast.success('Coupon deleted')
            fetchCoupons()
        } catch (err) {
            toast.error('Failed to delete coupon')
        }
    }

    const toggleActive = async (id, current) => {
        try {
            await api.put(`/coupons/${id}`, { isActive: !current })
            fetchCoupons()
        } catch (err) {
            toast.error('Failed to update coupon')
        }
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold dark:text-white">Manage Coupons</h1>
                <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> Add Coupon
                </button>
            </div>

            {showForm && (
                <div className="card p-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold dark:text-white">New Coupon</h2>
                        <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                            <X size={20} className="dark:text-white" />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input type="text" placeholder="CODE" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} className="input-field" required />
                        <select value={formData.discountType} onChange={(e) => setFormData({ ...formData, discountType: e.target.value })} className="input-field">
                            <option value="percentage">Percentage (%)</option>
                            <option value="fixed">Fixed Amount ($)</option>
                        </select>
                        <input type="number" placeholder="Discount Value" value={formData.discountValue} onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })} className="input-field" required min="0" />
                        <input type="number" placeholder="Min Order Amount" value={formData.minOrderAmount} onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })} className="input-field" min="0" />
                        <input type="number" placeholder="Max Discount (0 = no limit)" value={formData.maxDiscount} onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })} className="input-field" min="0" />
                        <input type="number" placeholder="Usage Limit (0 = unlimited)" value={formData.usageLimit} onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })} className="input-field" min="0" />
                        <input type="date" value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} className="input-field" required />
                        <div className="flex items-center gap-2 md:col-span-3">
                            <input type="checkbox" id="active" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} />
                            <label htmlFor="active" className="dark:text-white">Active</label>
                        </div>
                        <div className="md:col-span-3">
                            <button type="submit" className="btn-primary">Create Coupon</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coupons.map(coupon => (
                    <div key={coupon._id} className="card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                {coupon.discountType === 'percentage' ? <Percent size={20} className="text-primary-600" /> : <DollarSign size={20} className="text-primary-600" />}
                                <span className="text-2xl font-bold dark:text-white">{coupon.code}</span>
                            </div>
                            <button onClick={() => handleDelete(coupon._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Discount</span>
                                <span className="font-medium dark:text-white">
                                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `$${coupon.discountValue}`}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Min Order</span>
                                <span className="dark:text-white">${coupon.minOrderAmount}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Expires</span>
                                <span className="dark:text-white">{new Date(coupon.expiryDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Usage</span>
                                <span className="dark:text-white">{coupon.usageCount} / {coupon.usageLimit || '∞'}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => toggleActive(coupon._id, coupon.isActive)}
                            className={`w-full mt-4 py-2 rounded-lg text-sm font-medium transition-colors ${coupon.isActive
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 hover:bg-green-200'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200'
                                }`}
                        >
                            {coupon.isActive ? 'Active' : 'Inactive'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AdminCoupons

