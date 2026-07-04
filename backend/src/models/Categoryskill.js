import db from '../config/db.js';

class Categoryskill {
    // Lấy tất cả kỹ năng
    static async getAllCategoryskill() {
        try {
         const sql = 'SELECT * FROM danh_muc_ky_nang ORDER BY id_dm DESC';
            const [rows] = await db.query(sql);
            return rows;
        } catch (error) {
            console.error(`lỗi khi lấy tất cả danh mục kỹ năng: ${error.message}`);
            throw error;
        }
    }
    // Lấy danh mục kỹ năng theo ID
    static async getCategoryskillById(id_dm) {
        try {
            const sql = 'SELECT * FROM danh_muc_ky_nang WHERE id_dm = ?';
            const [rows] = await db.query(sql, [id_dm]);
            return rows.length > 0 ? rows[0] : null;
        } catch (error) {
            console.error(`Lỗi khi lấy danh mục kỹ năng theo ID: ${error.message}`);
            throw error;
        }
    }
    // Thêm danh mục kỹ năng mới
    static async addCategoryskill(categoryskillData) {
        try {
            const sql = 'INSERT INTO danh_muc_ky_nang SET ?';
            const [result] = await db.query(sql, [categoryskillData]);
            return result.insertId;
        } catch (error) {
            console.error(`Lỗi khi thêm danh mục kỹ năng: ${error.message}`);
        }
    }
    // Cập nhật danh mục kỹ năng
    static async updateCategoryskill(id_dm, categoryskillData) {
        try {
            const sql = 'UPDATE danh_muc_ky_nang SET ? WHERE id_dm = ?';
            const [result] = await db.query(sql, [categoryskillData, id_dm]);
            return result.affectedRows;
        } catch (error) {
            console.error(`Lỗi khi cập nhật danh mục kỹ năng: ${error.message}`);
        }
    }
    // Xóa kỹ năng
    static async deleteCategoryskill(id_dm) {
        try {
            const sql = 'DELETE FROM danh_muc_ky_nang WHERE id_dm = ?';
            const [result] = await db.query(sql, [id_dm]);
            return result.affectedRows;
        } catch (error) {
            console.error(`Lỗi khi xóa danh mục kỹ năng: ${error.message}`);
        }
    }
 
}
// Sửa thành export ES6
export default Categoryskill;