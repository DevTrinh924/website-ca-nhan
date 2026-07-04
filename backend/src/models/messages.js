import db from '../config/db.js';

class Message {
    // Lấy tất cả kỹ năng
    static async getAllMessages() {
        try {
            const sql = 'SELECT * FROM tin_nhan ORDER BY id DESC';
            const [rows] = await db.query(sql);
            return rows;
        } catch (error) {
            console.error(`lỗi khi lấy tất cả tin nhắn: ${error.message}`);
        
        }
    }
    // Lấy tin nhắn theo ID
    static async getMessageById(id) {
        try {
            const sql = 'SELECT * FROM tin_nhan WHERE id = ?';
            const [rows] = await db.query(sql, [id]);
            return rows.length > 0 ? rows[0] : null;
        } catch (error) {
            console.error(`Lỗi khi lấy tin nhắn theo ID: ${error.message}`);
           
        }
    }
    // Thêm kỹ năng mới
    static async addMessage(messageData) {
        try {
            const sql = 'INSERT INTO tin_nhan SET ?';
            const [result] = await db.query(sql, [messageData]);
            return result.insertId;
        } catch (error) {
            console.error(`Lỗi khi thêm tin nhắn: ${error.message}`);
        }
    }
    // Xóa tin nhắn
    static async deleteMessage(id) {
        try {
            const sql = 'DELETE FROM tin_nhan WHERE id = ?';
            const [result] = await db.query(sql, [id]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error(`Lỗi khi xóa tin nhắn: ${error.message}`);
        }
    }
 
}
// Sửa thành export ES6
export default Message;