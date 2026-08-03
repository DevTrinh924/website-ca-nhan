import db from '../config/db.js';

class Message {
    // Lấy tất cả tin nhắn
    static async getAllMessages() {
        try {
            const sql = 'SELECT * FROM tin_nhan ORDER BY id DESC';
            const result = await db.query(sql);
            return result.rows;
        } catch (error) {
            console.error(`lỗi khi lấy tất cả tin nhắn: ${error.message}`);
        }
    }
    // Lấy tin nhắn theo ID
    static async getMessageById(id) {
        try {
            const sql = 'SELECT * FROM tin_nhan WHERE id = $1';
            const result = await db.query(sql, [id]);
            return result.rows.length > 0 ? result.rows[0] : null;
        } catch (error) {
            console.error(`Lỗi khi lấy tin nhắn theo ID: ${error.message}`);
        }
    }
    // Thêm tin nhắn mới
    static async addMessage(messageData) {
        try {
            const { ten, Email, Tin_Nhan } = messageData;
            const sql = `INSERT INTO tin_nhan (ten, "Email", "Tin_Nhan")
                         VALUES ($1, $2, $3) RETURNING id`;
            const result = await db.query(sql, [ten, Email, Tin_Nhan]);
            return result.rows[0].id;
        } catch (error) {
            console.error(`Lỗi khi thêm tin nhắn: ${error.message}`);
        }
    }
    // Xóa tin nhắn
    static async deleteMessage(id) {
        try {
            const sql = 'DELETE FROM tin_nhan WHERE id = $1';
            const result = await db.query(sql, [id]);
            return result.rowCount > 0;
        } catch (error) {
            console.error(`Lỗi khi xóa tin nhắn: ${error.message}`);
        }
    }
}

export default Message;
