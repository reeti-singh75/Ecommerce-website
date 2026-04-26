import express from 'express';
import {
    createReview, getProductReviews, deleteReview
} from '../controllers/reviewController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { reviewValidation } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.get('/product/:productId', getProductReviews);
router.post('/', protect, reviewValidation, createReview);
router.delete('/:id', protect, adminOnly, deleteReview);

export default router;

