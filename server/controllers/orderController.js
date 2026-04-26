import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';
import { sendOrderConfirmationEmail } from '../utils/sendEmail.js';
import User from '../models/User.js';

export const createOrder = async (req, res) => {
    try {
        const { items, shippingAddress, paymentMethod, couponCode } = req.body;

        let itemsPrice = 0;
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).json({ message: `Product ${item.product} not found` });
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({ message: `Not enough stock for ${product.name}` });
            }
            itemsPrice += product.price * item.quantity;
        }

        const shippingPrice = itemsPrice > 100 ? 0 : 10;
        const taxPrice = Number((itemsPrice * 0.18).toFixed(2));
        let discountPrice = 0;

        if (couponCode) {
            const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
            if (coupon && coupon.expiryDate > new Date() && coupon.usageCount < coupon.usageLimit) {
                if (itemsPrice >= coupon.minOrderAmount) {
                    if (coupon.discountType === 'percentage') {
                        discountPrice = (itemsPrice * coupon.discountValue) / 100;
                        if (coupon.maxDiscount > 0) discountPrice = Math.min(discountPrice, coupon.maxDiscount);
                    } else {
                        discountPrice = coupon.discountValue;
                    }
                    coupon.usageCount += 1;
                    await coupon.save();
                }
            }
        }

        const totalPrice = Number((itemsPrice + shippingPrice + taxPrice - discountPrice).toFixed(2));

        const order = await Order.create({
            user: req.user._id,
            items: items.map(item => ({
                product: item.product,
                name: item.name,
                image: item.image,
                price: item.price,
                quantity: item.quantity
            })),
            shippingAddress,
            payment: { method: paymentMethod || 'card' },
            itemsPrice,
            shippingPrice,
            taxPrice,
            discountPrice,
            totalPrice,
            couponCode: couponCode || ''
        });

        for (const item of items) {
            await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
        }

        await Cart.findOneAndDelete({ user: req.user._id });

        const user = await User.findById(req.user._id);
        await sendOrderConfirmationEmail(user.email, order);

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .populate('items.product', 'name images');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('items.product');
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const { status, page = 1, limit = 20 } = req.query;
        const query = {};
        if (status) query.status = status;

        const orders = await Order.find(query)
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Order.countDocuments(query);
        res.json({ orders, total, page: Number(page), pages: Math.ceil(total / limit) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = status;
        if (status === 'delivered') {
            order.deliveredAt = new Date();
        }

        await order.save();
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

