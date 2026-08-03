import db from '../config/db.js';

class Projects {
    // Lấy tất cả dự án
    static async getAll() {
        try {
            const sql = 'SELECT * FROM du_an ORDER BY id DESC';
            const result = await db.query(sql);
            return result.rows;
        } catch (error) {
            throw new Error(`Lỗi khi lấy dữ liệu: ${error.message}`);
        }
    }

    // Lấy dự án theo ID
    static async getById(id) {
        try {
            const sql = 'SELECT * FROM du_an WHERE id = $1';
            const result = await db.query(sql, [id]);
            return result.rows.length > 0 ? result.rows[0] : null;
        } catch (error) {
            throw new Error(`Lỗi khi lấy dự án: ${error.message}`);
        }
    }

    // Thêm dự án mới
    static async add(project) {
        try {
            const { ten, hinh = null, mo_ta = null, cong_nghe = null, link_demo = null, link_ma_nguon = null } = project;
            const sql = `INSERT INTO du_an (ten, hinh, mo_ta, cong_nghe, link_demo, link_ma_nguon)
                         VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`;
            const result = await db.query(sql, [ten, hinh, mo_ta, cong_nghe, link_demo, link_ma_nguon]);
            return result.rows[0].id;
        } catch (error) {
            throw new Error(`Lỗi khi thêm dự án: ${error.message}`);
        }
    }

    // Cập nhật dự án
    static async update(id, project) {
        try {
            const { ten, hinh = null, mo_ta = null, cong_nghe = null, link_demo = null, link_ma_nguon = null } = project;
            const sql = `UPDATE du_an
                         SET ten = $1, hinh = $2, mo_ta = $3, cong_nghe = $4, link_demo = $5, link_ma_nguon = $6
                         WHERE id = $7`;
            const result = await db.query(sql, [ten, hinh, mo_ta, cong_nghe, link_demo, link_ma_nguon, id]);
            return result.rowCount;
        } catch (error) {
            throw new Error(`Lỗi khi cập nhật dự án: ${error.message}`);
        }
    }

    // Xóa dự án
    static async delete(id) {
        try {
            const sql = 'DELETE FROM du_an WHERE id = $1';
            const result = await db.query(sql, [id]);
            return result.rowCount;
        } catch (error) {
            throw new Error(`Lỗi khi xóa dự án: ${error.message}`);
        }
    }
}

export default Projects;
