import express from 'express';
import MessageController from '../controllers/message.controller.js';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();
// Lấy tất cả tin nhắn
router.get('/', MessageController.getAllMessages);
// Lấy tin nhắn theo ID
router.get('/:id', MessageController.getMessageById);
// Thêm tin nhắn mới
router.post('/', MessageController.addMessage);
// Xóa tin nhắn
router.delete('/:id', authMiddleware, adminMiddleware, MessageController.deleteMessage);
export default router;
