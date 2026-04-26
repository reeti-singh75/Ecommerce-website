import express from 'express';
import { createPaymentIntent, getStripeKey } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stripe-key', protect, getStripeKey);
router.post('/create-payment-intent', protect, createPaymentIntent);

export default router;

