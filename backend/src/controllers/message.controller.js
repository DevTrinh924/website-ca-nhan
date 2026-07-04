

import Message from '../models/messages.js';

class MessageController {
    // Lấy tất cả tin nhắn
    static async getAllMessages(req, res) {
        try {
            const messages = await Message.getAllMessages();
             res.status(200).json(messages);
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
    // Lấy kỹ năng theo ID
    static async getMessageById(req, res) {
        try {
            const id = req.params.id;
            const message = await Message.getMessageById(id);
            if (!message) {
                return res.status(404).json({ message: 'tin nhắn không tồn tại' });
            }
           res.status(200).json(message);
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
    // Thêm kỹ năng mới
    static async addMessage(req, res) {
    try {
        const messageData = req.body;
        const messageId = await Message.addMessage(messageData);  // ĐÃ SỬA TÊN PHƯƠNG THỨC
        res.status(201).json({ id: messageId, ...messageData });
    } catch (error) {
        res.status(500).json({ message: 'lỗi server', error: error.message });
    }
}
    // Xóa kỹ năng
    static async deleteMessage(req, res) {
        try {
            const id = req.params.id;
            const deleted = await Message.deleteMessage(id);
            if (!deleted) {
                return res.status(404).json({ message: 'tin nhắn không tồn tại' });
            }
            return res.status(200).json({ id });
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
}
export default MessageController;


