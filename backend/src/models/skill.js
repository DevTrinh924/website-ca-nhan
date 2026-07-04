import db from '../config/db.js';

class Skill {
    // Lấy tất cả kỹ năng
    static async getAllSkills() {
        try {
          const sql = 'SELECT * FROM ky_nang ORDER BY id DESC';
            const [rows] = await db.query(sql);
            return rows;
        } catch (error) {
            console.error(`lỗi khi lấy tất cả kỹ năng: ${error.message}`);
            throw error;
        }
    }
    // Lấy kỹ năng theo ID
    static async getSkillById(id) {
        try {
            const sql = 'SELECT * FROM ky_nang WHERE id = ?';
            const [rows] = await db.query(sql, [id]);
            return rows.length > 0 ? rows[0] : null;
        } catch (error) {
            console.error(`Lỗi khi lấy kỹ năng theo ID: ${error.message}`);
           
        }
    }
    // Thêm kỹ năng mới
    static async addSkill(skillData) {
        try {
            const sql = 'INSERT INTO ky_nang SET ?';
            const [result] = await db.query(sql, [skillData]);
            return result.insertId;
        } catch (error) {
            console.error(`Lỗi khi thêm kỹ năng: ${error.message}`);
        }
    }
    // Cập nhật kỹ năng
    static async updateSkill(id, skillData) {
        try {
            const sql = 'UPDATE ky_nang SET ? WHERE id = ?';
            const [result] = await db.query(sql, [skillData, id]);
            return result.affectedRows;
        } catch (error) {
            console.error(`Lỗi khi cập nhật kỹ năng: ${error.message}`);
        }
    }
    // Xóa kỹ năng
    static async deleteSkill(id) {
        try {
            const sql = 'DELETE FROM ky_nang WHERE id = ?';
            const [result] = await db.query(sql, [id]);
            return result.affectedRows;
        } catch (error) {
            console.error(`Lỗi khi xóa kỹ năng: ${error.message}`);
        }
    }
 
}
// Sửa thành export ES6
export default Skill;