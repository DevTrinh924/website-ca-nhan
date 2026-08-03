import db from '../config/db.js';

class Skill {
    // Lấy tất cả kỹ năng
    static async getAllSkills() {
        try {
            const sql = 'SELECT * FROM ky_nang ORDER BY id DESC';
            const result = await db.query(sql);
            return result.rows;
        } catch (error) {
            console.error(`lỗi khi lấy tất cả kỹ năng: ${error.message}`);
            throw error;
        }
    }
    // Lấy kỹ năng theo ID
    static async getSkillById(id) {
        try {
            const sql = 'SELECT * FROM ky_nang WHERE id = $1';
            const result = await db.query(sql, [id]);
            return result.rows.length > 0 ? result.rows[0] : null;
        } catch (error) {
            console.error(`Lỗi khi lấy kỹ năng theo ID: ${error.message}`);
        }
    }
    // Thêm kỹ năng mới
    static async addSkill(skillData) {
        try {
            const { ten_kn, muc_do = null, id_dm = null } = skillData;
            const sql = `INSERT INTO ky_nang (ten_kn, muc_do, id_dm)
                         VALUES ($1, $2, $3) RETURNING id`;
            const result = await db.query(sql, [ten_kn, muc_do, id_dm]);
            return result.rows[0].id;
        } catch (error) {
            console.error(`Lỗi khi thêm kỹ năng: ${error.message}`);
        }
    }
    // Cập nhật kỹ năng
    static async updateSkill(id, skillData) {
        try {
            const { ten_kn, muc_do = null, id_dm = null } = skillData;
            const sql = `UPDATE ky_nang
                         SET ten_kn = $1, muc_do = $2, id_dm = $3
                         WHERE id = $4`;
            const result = await db.query(sql, [ten_kn, muc_do, id_dm, id]);
            return result.rowCount;
        } catch (error) {
            console.error(`Lỗi khi cập nhật kỹ năng: ${error.message}`);
        }
    }
    // Xóa kỹ năng
    static async deleteSkill(id) {
        try {
            const sql = 'DELETE FROM ky_nang WHERE id = $1';
            const result = await db.query(sql, [id]);
            return result.rowCount;
        } catch (error) {
            console.error(`Lỗi khi xóa kỹ năng: ${error.message}`);
        }
    }
}

export default Skill;
