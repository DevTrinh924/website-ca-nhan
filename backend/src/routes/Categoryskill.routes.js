// routes/Categoryskill.routes.js
import express from 'express';
import CategoryskillController from '../controllers/Categoryskill.controller.js';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes - có thể không cần xác thực
router.get('/', CategoryskillController.getAllCategoryskill);
router.get('/:id', CategoryskillController.getCategoryskillById);

// Protected routes - chỉ admin mới được thêm/sửa/xóa
router.post('/', authMiddleware, adminMiddleware, CategoryskillController.addCategoryskill);
router.put('/:id', authMiddleware, adminMiddleware, CategoryskillController.updateCategoryskill);
router.delete('/:id', authMiddleware, adminMiddleware, CategoryskillController.deleteCategoryskill);

export default router;