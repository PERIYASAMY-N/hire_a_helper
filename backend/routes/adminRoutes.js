import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/adminMiddleware.js';
import { getAllUsers } from '../controllers/adminController.js';

const router = express.Router();

// Admin-only routes
router.use(verifyToken);
router.use(isAdmin);

router.get('/users', getAllUsers);

export default router;
