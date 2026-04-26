import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { fetchProducts } from '../store/slices/productSlice'
import ProductCard from '../components/ProductCard'
import LoadingSpinner from '../components/LoadingSpinner'

const Products = () => {
    const dispatch = useDispatch()
    const [searchParams, setSearchParams] = useSearchParams()
    const { products, loading, pagination } = useSelector(state => state.product)

    const [filters, setFilters] = useState({
        keyword: searchParams.get('keyword') || '',
        category: searchParams.get('category') || '',
        minPrice: searchParams.get('minPrice') || '',
        maxPrice: searchParams.get('maxPrice') || '',
        rating: searchParams.get('rating') || '',
        sort: searchParams.get('sort') || '',
    })
    const [showFilters, setShowFilters] = useState(false)

    useEffect(() => {
        const params = {}
        if (filters.keyword) params.keyword = filters.keyword
        if (filters.category) params.category = filters.category
        if (filters.minPrice) params.minPrice = filters.minPrice
        if (filters.maxPrice) params.maxPrice = filters.maxPrice
        if (filters.rating) params.rating = filters.rating
        if (filters.sort) params.sort = filters.sort
        params.page = searchParams.get('page') || 1

        dispatch(fetchProducts(params))
        setSearchParams(params)
    }, [dispatch, filters, searchParams.get('page')])

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }))
    }

    const clearFilters = () => {
        setFilters({ keyword: '', category: '', minPrice: '', maxPrice: '', rating: '', sort: '' })
    }

    const categories = ['Electronics', 'Fashion', 'Home & Living', 'Books', 'Sports']

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Filters Sidebar */}
                <aside className={`md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sticky top-24">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-lg dark:text-white">Filters</h3>
                            <button onClick={clearFilters} className="text-sm text-primary-600 hover:text-primary-700">Clear</button>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Search</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={filters.keyword}
                                    onChange={(e) => handleFilterChange('keyword', e.target.value)}
                                    placeholder="Search products..."
                                    className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                                <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Category</label>
                            <div className="space-y-2">
                                {categories.map(cat => (
                                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={filters.category === cat}
                                            onChange={() => handleFilterChange('category', cat)}
                                            className="text-primary-600"
                                        />
                                        <span className="text-sm dark:text-gray-300">{cat}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Price Range</label>
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={filters.minPrice}
                                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={filters.maxPrice}
                                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                />
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Min Rating</label>
                            <select
                                value={filters.rating}
                                onChange={(e) => handleFilterChange('rating', e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            >
                                <option value="">Any Rating</option>
                                <option value="4">4+ Stars</option>
                                <option value="3">3+ Stars</option>
                                <option value="2">2+ Stars</option>
                            </select>
                        </div>
                    </div>
                </aside>

                {/* Products Grid */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold dark:text-white">Products</h1>
                        <div className="flex items-center gap-4">
                            <select
                                value={filters.sort}
                                onChange={(e) => handleFilterChange('sort', e.target.value)}
                                className="px-3 py-2 border rounded-lg text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                            >
                                <option value="">Sort By</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                                <option value="newest">Newest</option>
                            </select>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="md:hidden p-2 border rounded-lg dark:border-gray-600 dark:text-white"
                            >
                                <SlidersHorizontal size={18} />
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12"><LoadingSpinner size={40} /></div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500 dark:text-gray-400">No products found.</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map(product => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>

                            {pagination.pages > 1 && (
                                <div className="flex justify-center gap-2 mt-8">
                                    {Array.from({ length: pagination.pages }, (_, i) => (
                                        <button
                                            key={i + 1}
                                            onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), page: i + 1 })}
                                            className={`px-4 py-2 rounded-lg ${pagination.page === i + 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-white hover:bg-gray-300'}`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Products

