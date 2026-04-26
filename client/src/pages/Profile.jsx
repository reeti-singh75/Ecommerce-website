import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { User, Mail, MapPin, Plus, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { getProfile } from '../store/slices/authSlice'
import api from '../api/axios'
import LoadingSpinner from '../components/LoadingSpinner'

const Profile = () => {
    const dispatch = useDispatch()
    const { user, loading } = useSelector(state => state.auth)
    const [showAddressForm, setShowAddressForm] = useState(false)
    const [addressForm, setAddressForm] = useState({
        street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false
    })

    useEffect(() => {
        dispatch(getProfile())
    }, [dispatch])

    const handleAddAddress = async (e) => {
        e.preventDefault()
        try {
            await api.post('/auth/address', addressForm)
            toast.success('Address added')
            setShowAddressForm(false)
            setAddressForm({ street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false })
            dispatch(getProfile())
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to add address')
        }
    }

    const handleDeleteAddress = async (id) => {
        try {
            await api.delete(`/auth/address/${id}`)
            toast.success('Address removed')
            dispatch(getProfile())
        } catch (err) {
            toast.error('Failed to remove address')
        }
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold dark:text-white mb-8">My Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Info */}
                <div className="md:col-span-1">
                    <div className="card p-6 text-center">
                        <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900 rounded-full mx-auto flex items-center justify-center mb-4">
                            <User size={40} className="text-primary-600 dark:text-primary-400" />
                        </div>
                        <h2 className="text-xl font-bold dark:text-white">{user?.name}</h2>
                        <div className="flex items-center justify-center gap-2 mt-2 text-gray-500 dark:text-gray-400">
                            <Mail size={16} />
                            <span>{user?.email}</span>
                        </div>
                        <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${user?.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'}`}>
                            {user?.role?.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Addresses */}
                <div className="md:col-span-2">
                    <div className="card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold dark:text-white flex items-center gap-2">
                                <MapPin size={20} /> Saved Addresses
                            </h2>
                            <button
                                onClick={() => setShowAddressForm(!showAddressForm)}
                                className="btn-secondary text-sm flex items-center gap-1"
                            >
                                <Plus size={16} /> Add Address
                            </button>
                        </div>

                        {showAddressForm && (
                            <form onSubmit={handleAddAddress} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6 space-y-3">
                                <input
                                    type="text"
                                    placeholder="Street Address"
                                    value={addressForm.street}
                                    onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                                    className="input-field"
                                    required
                                />
                                <div className="grid grid-cols-2 gap-3">
                                    <input
                                        type="text"
                                        placeholder="City"
                                        value={addressForm.city}
                                        onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                    <input
                                        type="text"
                                        placeholder="State"
                                        value={addressForm.state}
                                        onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <input
                                        type="text"
                                        placeholder="ZIP Code"
                                        value={addressForm.zipCode}
                                        onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                    <input
                                        type="text"
                                        placeholder="Country"
                                        value={addressForm.country}
                                        onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <label className="flex items-center gap-2 dark:text-white">
                                    <input
                                        type="checkbox"
                                        checked={addressForm.isDefault}
                                        onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                                    />
                                    Set as default address
                                </label>
                                <button type="submit" className="btn-primary">Save Address</button>
                            </form>
                        )}

                        <div className="space-y-3">
                            {user?.addresses?.length === 0 ? (
                                <p className="text-gray-500 dark:text-gray-400 text-center py-4">No saved addresses.</p>
                            ) : (
                                user?.addresses?.map(addr => (
                                    <div key={addr._id} className="border dark:border-gray-700 rounded-lg p-4 flex justify-between items-start">
                                        <div>
                                            <p className="dark:text-white">{addr.street}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{addr.city}, {addr.state} {addr.zipCode}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{addr.country}</p>
                                            {addr.isDefault && (
                                                <span className="inline-block mt-1 px-2 py-0.5 bg-primary-100 text-primary-700 text-xs rounded dark:bg-primary-900 dark:text-primary-300">Default</span>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => handleDeleteAddress(addr._id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile

