import express from 'express';
import { registerController, loginController } from '../controllers/authController.js';
import { isAdmin, requireSignIn } from '../middlewares/authMiddleware.js'; // 1. Import karein

const router = express.Router();

// REGISTER || POST
router.post('/register', registerController);

// LOGIN || POST
router.post('/login', loginController);

// TEST ROUTE || GET (Sirf testing ke liye)
router.get('/test', requireSignIn, isAdmin, (req, res) => {
    res.send({ message: "Protected Route Accessed!" });
});

export default router;