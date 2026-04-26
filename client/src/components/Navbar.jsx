import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { ShoppingCart, Heart, Menu, X, Moon, Sun, User, Search, LogOut } from 'lucide-react'
import { logout } from '../store/slices/authSlice'
import { toggleDarkMode } from '../store/slices/uiSlice'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { user, isAuthenticated } = useSelector(state => state.auth)
    const { cart } = useSelector(state => state.cart)
    const { darkMode } = useSelector(state => state.ui)

    const cartCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`)
            setSearchQuery('')
        }
    }

    const handleLogout = () => {
        dispatch(logout())
        navigate('/')
    }

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                        ShopEase
                    </Link>

                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        </div>
                    </form>

                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={() => dispatch(toggleDarkMode())}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <Link to="/products" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium">
                            Products
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link to="/wishlist" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative">
                                    <Heart size={20} className="text-gray-700 dark:text-gray-300" />
                                </Link>
                                <Link to="/cart" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative">
                                    <ShoppingCart size={20} className="text-gray-700 dark:text-gray-300" />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                                <div className="relative group">
                                    <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                        <User size={20} />
                                        <span className="font-medium">{user?.name?.split(' ')[0]}</span>
                                    </button>
                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 hidden group-hover:block border dark:border-gray-700">
                                        <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">Profile</Link>
                                        <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">My Orders</Link>
                                        {user?.role === 'admin' && (
                                            <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-primary-600">Admin Panel</Link>
                                        )}
                                        <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-red-600 flex items-center gap-2">
                                            <LogOut size={16} /> Logout
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login" className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium">Login</Link>
                                <Link to="/register" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Register</Link>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700 px-4 py-4 space-y-3">
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                        <button type="submit" className="p-2 bg-primary-600 text-white rounded-lg"><Search size={18} /></button>
                    </form>
                    <Link to="/products" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Products</Link>
                    {isAuthenticated ? (
                        <>
                            <Link to="/cart" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Cart ({cartCount})</Link>
                            <Link to="/wishlist" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Wishlist</Link>
                            <Link to="/orders" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>My Orders</Link>
                            <Link to="/profile" className="block py-2 text-gray-700 dark:text-gray-300" onClick={() => setIsOpen(false)}>Profile</Link>
                            {user?.role === 'admin' && (
                                <Link to="/admin/dashboard" className="block py-2 text-primary-600" onClick={() => setIsOpen(false)}>Admin Panel</Link>
                            )}
                            <button onClick={handleLogout} className="block py-2 text-red-600 w-full text-left">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="block py-2 text-primary-600" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/register" className="block py-2 text-primary-600" onClick={() => setIsOpen(false)}>Register</Link>
                        </>
                    )}
                    <button onClick={() => dispatch(toggleDarkMode())} className="flex items-center gap-2 py-2 text-gray-700 dark:text-gray-300">
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                        {darkMode ? 'Light Mode' : 'Dark Mode'}
                    </button>
                </div>
            )}
        </nav>
    )
}

export default Navbar

