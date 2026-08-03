import db from '../config/db.js';

class Categoryskill {
    // Lấy tất cả danh mục kỹ năng
    static async getAllCategoryskill() {
        try {
            const sql = 'SELECT * FROM danh_muc_ky_nang ORDER BY id_dm DESC';
            const result = await db.query(sql);
            return result.rows;
        } catch (error) {
            console.error(`lỗi khi lấy tất cả danh mục kỹ năng: ${error.message}`);
            throw error;
        }
    }
    // Lấy danh mục kỹ năng theo ID
    static async getCategoryskillById(id_dm) {
        try {
            const sql = 'SELECT * FROM danh_muc_ky_nang WHERE id_dm = $1';
            const result = await db.query(sql, [id_dm]);
            return result.rows.length > 0 ? result.rows[0] : null;
        } catch (error) {
            console.error(`Lỗi khi lấy danh mục kỹ năng theo ID: ${error.message}`);
            throw error;
        }
    }
    // Thêm danh mục kỹ năng mới
    static async addCategoryskill(categoryskillData) {
        try {
            const { ten_dm_kn } = categoryskillData;
            const sql = 'INSERT INTO danh_muc_ky_nang (ten_dm_kn) VALUES ($1) RETURNING id_dm';
            const result = await db.query(sql, [ten_dm_kn]);
            return result.rows[0].id_dm;
        } catch (error) {
            console.error(`Lỗi khi thêm danh mục kỹ năng: ${error.message}`);
        }
    }
    // Cập nhật danh mục kỹ năng
    static async updateCategoryskill(id_dm, categoryskillData) {
        try {
            const { ten_dm_kn } = categoryskillData;
            const sql = 'UPDATE danh_muc_ky_nang SET ten_dm_kn = $1 WHERE id_dm = $2';
            const result = await db.query(sql, [ten_dm_kn, id_dm]);
            return result.rowCount;
        } catch (error) {
            console.error(`Lỗi khi cập nhật danh mục kỹ năng: ${error.message}`);
        }
    }
    // Xóa danh mục kỹ năng
    static async deleteCategoryskill(id_dm) {
        try {
            const sql = 'DELETE FROM danh_muc_ky_nang WHERE id_dm = $1';
            const result = await db.query(sql, [id_dm]);
            return result.rowCount;
        } catch (error) {
            console.error(`Lỗi khi xóa kỹ năng: ${error.message}`);
        }
    }
}

export default Categoryskill;
