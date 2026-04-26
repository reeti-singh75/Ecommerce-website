import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">ShopEase</h3>
                        <p className="text-sm mb-4">Your one-stop destination for quality products at unbeatable prices.</p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
                            <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
                            <li><Link to="/orders" className="hover:text-white transition-colors">My Orders</Link></li>
                            <li><Link to="/profile" className="hover:text-white transition-colors">Profile</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Categories</h4>
                        <ul className="space-y-2">
                            <li><Link to="/products?category=Electronics" className="hover:text-white transition-colors">Electronics</Link></li>
                            <li><Link to="/products?category=Fashion" className="hover:text-white transition-colors">Fashion</Link></li>
                            <li><Link to="/products?category=Home" className="hover:text-white transition-colors">Home & Living</Link></li>
                            <li><Link to="/products?category=Sports" className="hover:text-white transition-colors">Sports</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2"><Mail size={16} /> support@shopease.com</li>
                            <li className="flex items-center gap-2"><Phone size={16} /> +1 (555) 123-4567</li>
                            <li className="flex items-center gap-2"><MapPin size={16} /> 123 Commerce St, NY</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

