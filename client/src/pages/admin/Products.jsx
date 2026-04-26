import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { toast } from 'react-toastify'
import api from '../../api/axios'
import LoadingSpinner from '../../components/LoadingSpinner'

const AdminProducts = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState(null)
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', comparePrice: '', stock: '',
        category: '', brand: '', images: [''], isFeatured: false
    })

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products?limit=100')
            setProducts(data.products)
        } catch (err) {
            toast.error('Failed to load products')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const payload = {
                ...formData,
                price: Number(formData.price),
                comparePrice: Number(formData.comparePrice) || 0,
                stock: Number(formData.stock),
                images: formData.images.filter(img => img.trim() !== '')
            }
            if (editing) {
                await api.put(`/products/${editing}`, payload)
                toast.success('Product updated')
            } else {
                await api.post('/products', payload)
                toast.success('Product created')
            }
            setShowForm(false)
            setEditing(null)
            setFormData({ name: '', description: '', price: '', comparePrice: '', stock: '', category: '', brand: '', images: [''], isFeatured: false })
            fetchProducts()
        } catch (err) {
            toast.error(err.response?.data?.message || 'Operation failed')
        }
    }

    const handleEdit = (product) => {
        setEditing(product._id)
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            comparePrice: product.comparePrice || '',
            stock: product.stock,
            category: product.category?._id || product.category,
            brand: product.brand,
            images: product.images.length > 0 ? product.images : [''],
            isFeatured: product.isFeatured
        })
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this product?')) return
        try {
            await api.delete(`/products/${id}`)
            toast.success('Product deleted')
            fetchProducts()
        } catch (err) {
            toast.error('Failed to delete product')
        }
    }

    const addImageField = () => setFormData({ ...formData, images: [...formData.images, ''] })
    const updateImage = (idx, val) => {
        const newImages = [...formData.images]
        newImages[idx] = val
        setFormData({ ...formData, images: newImages })
    }
    const removeImage = (idx) => {
        setFormData({ ...formData, images: formData.images.filter((_, i) => i !== idx) })
    }

    if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size={40} /></div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold dark:text-white">Manage Products</h1>
                <button
                    onClick={() => { setShowForm(true); setEditing(null); }}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={18} /> Add Product
                </button>
            </div>

            {showForm && (
                <div className="card p-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold dark:text-white">{editing ? 'Edit Product' : 'New Product'}</h2>
                        <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                            <X size={20} className="dark:text-white" />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" required />
                        <input type="text" placeholder="Brand" value={formData.brand} onChange={(e) => setFormData({ ...formData, brand: e.target.value })} className="input-field" />
                        <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="input-field" required min="0" step="0.01" />
                        <input type="number" placeholder="Compare Price" value={formData.comparePrice} onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })} className="input-field" min="0" step="0.01" />
                        <input type="number" placeholder="Stock" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} className="input-field" required min="0" />
                        <input type="text" placeholder="Category ID" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="input-field" required />
                        <div className="md:col-span-2">
                            <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field" rows="3" required />
                        </div>
                        <div className="md:col-span-2">
                            <label className="text-sm font-medium mb-2 block dark:text-white">Images</label>
                            {formData.images.map((img, idx) => (
                                <div key={idx} className="flex gap-2 mb-2">
                                    <input type="text" placeholder="Image URL" value={img} onChange={(e) => updateImage(idx, e.target.value)} className="input-field" />
                                    {formData.images.length > 1 && (
                                        <button type="button" onClick={() => removeImage(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                    )}
                                </div>
                            ))}
                            <button type="button" onClick={addImageField} className="text-sm text-primary-600 hover:text-primary-700">+ Add Image URL</button>
                        </div>
                        <div className="md:col-span-2 flex items-center gap-2">
                            <input type="checkbox" id="featured" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} />
                            <label htmlFor="featured" className="dark:text-white">Featured Product</label>
                        </div>
                        <div className="md:col-span-2">
                            <button type="submit" className="btn-primary">{editing ? 'Update Product' : 'Create Product'}</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr className="text-left text-sm text-gray-500 dark:text-gray-400">
                                <th className="px-6 py-3">Product</th>
                                <th className="px-6 py-3">Price</th>
                                <th className="px-6 py-3">Stock</th>
                                <th className="px-6 py-3">Category</th>
                                <th className="px-6 py-3">Featured</th>
                                <th className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y dark:divide-gray-700">
                            {products.map(product => (
                                <tr key={product._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={product.images?.[0]} alt="" className="w-10 h-10 object-cover rounded" />
                                            <span className="font-medium dark:text-white">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 dark:text-white">${product.price?.toFixed(2)}</td>
                                    <td className="px-6 py-4 dark:text-white">{product.stock}</td>
                                    <td className="px-6 py-4 dark:text-white">{product.category?.name || 'N/A'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs ${product.isFeatured ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300'}`}>
                                            {product.isFeatured ? 'Yes' : 'No'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button onClick={() => handleEdit(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={16} /></button>
                                            <button onClick={() => handleDelete(product._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                                        </div>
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

export default AdminProducts

