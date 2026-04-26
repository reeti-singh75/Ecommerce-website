import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce');
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const categories = [
    { name: 'Electronics', description: 'Latest gadgets and devices', image: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=400' },
    { name: 'Fashion', description: 'Trendy clothing and accessories', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400' },
    { name: 'Home & Living', description: 'Furniture and home decor', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400' },
    { name: 'Books', description: 'Physical and digital books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400' },
    { name: 'Sports', description: 'Sports equipment and gear', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400' }
];

const products = [
    {
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and superior sound quality.',
        price: 79.99,
        comparePrice: 99.99,
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'],
        stock: 50,
        brand: 'SoundMax',
        isFeatured: true,
        tags: ['headphones', 'audio', 'wireless']
    },
    {
        name: 'Smart Watch Pro',
        description: 'Advanced fitness tracking, heart rate monitor, GPS, and 7-day battery life in a sleek design.',
        price: 199.99,
        comparePrice: 249.99,
        images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'],
        stock: 30,
        brand: 'TechGear',
        isFeatured: true,
        tags: ['smartwatch', 'fitness', 'wearable']
    },
    {
        name: '4K Ultra HD Smart TV 55"',
        description: 'Crystal clear 4K resolution with HDR10+, built-in streaming apps, and voice control.',
        price: 449.99,
        comparePrice: 599.99,
        images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600'],
        stock: 20,
        brand: 'VisionPlus',
        isFeatured: true,
        tags: ['tv', '4k', 'entertainment']
    },
    {
        name: 'Leather Jacket',
        description: 'Genuine leather jacket with quilted lining, multiple pockets, and modern slim fit.',
        price: 129.99,
        comparePrice: 179.99,
        images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600'],
        stock: 25,
        brand: 'UrbanStyle',
        isFeatured: false,
        tags: ['fashion', 'leather', 'jacket']
    },
    {
        name: 'Running Shoes',
        description: 'Lightweight breathable mesh upper with responsive cushioning for all-day comfort.',
        price: 89.99,
        comparePrice: 119.99,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'],
        stock: 60,
        brand: 'RunFast',
        isFeatured: true,
        tags: ['shoes', 'running', 'sports']
    },
    {
        name: 'Modern Sofa',
        description: 'Comfortable 3-seater sofa with premium fabric upholstery and solid wood legs.',
        price: 599.99,
        comparePrice: 799.99,
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600'],
        stock: 10,
        brand: 'HomeComfort',
        isFeatured: false,
        tags: ['furniture', 'sofa', 'living']
    },
    {
        name: 'Coffee Maker',
        description: 'Programmable drip coffee maker with thermal carafe, brew strength control, and auto shut-off.',
        price: 49.99,
        comparePrice: 69.99,
        images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600'],
        stock: 40,
        brand: 'BrewMaster',
        isFeatured: false,
        tags: ['kitchen', 'coffee', 'appliance']
    },
    {
        name: 'Yoga Mat',
        description: 'Extra thick non-slip yoga mat with carrying strap. Eco-friendly TPE material.',
        price: 29.99,
        comparePrice: 39.99,
        images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600'],
        stock: 80,
        brand: 'ZenFit',
        isFeatured: false,
        tags: ['yoga', 'fitness', 'mat']
    }
];

const seedData = async () => {
    await connectDB();

    try {
        await User.deleteMany();
        await Category.deleteMany();
        await Product.deleteMany();

        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin'
        });

        const regularUser = await User.create({
            name: 'John Doe',
            email: 'user@example.com',
            password: 'user123',
            role: 'user'
        });

        console.log('Users created');

        const createdCategories = await Category.insertMany(categories);
        console.log('Categories created');

        const categoryMap = {};
        createdCategories.forEach(cat => {
            categoryMap[cat.name] = cat._id;
        });

        const productsWithCategories = products.map(product => {
            let catName = 'Electronics';
            if (product.tags.includes('fashion') || product.tags.includes('leather')) catName = 'Fashion';
            else if (product.tags.includes('furniture') || product.tags.includes('living') || product.tags.includes('kitchen')) catName = 'Home & Living';
            else if (product.tags.includes('yoga') || product.tags.includes('running') || product.tags.includes('sports')) catName = 'Sports';

            return { ...product, category: categoryMap[catName] };
        });

        await Product.insertMany(productsWithCategories);
        console.log('Products created');

        console.log('Seeding completed successfully!');
        console.log('Admin: admin@example.com / admin123');
        console.log('User: user@example.com / user123');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedData();

