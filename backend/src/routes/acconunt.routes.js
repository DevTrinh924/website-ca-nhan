import express from 'express';
import AccountController from '../controllers/Account.controller.js';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', AccountController.register);
router.post('/login', AccountController.login);

// Protected routes
router.get('/me', authMiddleware, AccountController.getCurrentUser);
router.get('/users', authMiddleware, adminMiddleware, AccountController.getAllUsers);

export default router;