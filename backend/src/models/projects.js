import db from '../config/db.js';

class Projects {
    // Lấy tất cả dự án
    static async getAll() {
        try {
            const sql = 'SELECT * FROM du_an ORDER BY id DESC';
            const [rows] = await db.query(sql);
            return rows;
        } catch (error) {
            throw new Error(`Lỗi khi lấy dữ liệu: ${error.message}`);
        }
    }

    // Lấy dự án theo ID
    static async getById(id) {
        try {
            const sql = 'SELECT * FROM du_an WHERE id = ?';
            const [rows] = await db.query(sql, [id]);
            return rows.length > 0 ? rows[0] : null;
        } catch (error) {
            throw new Error(`Lỗi khi lấy dự án: ${error.message}`);
        }
    }

    // Thêm dự án mới
    static async add(project) {
        try {
            const sql = 'INSERT INTO du_an SET ?';
            const [result] = await db.query(sql, [project]);
            return result.insertId;
        } catch (error) {
            throw new Error(`Lỗi khi thêm dự án: ${error.message}`);
        }
    }

    // Cập nhật dự án
    static async update(id, project) {
        try {
            const sql = 'UPDATE du_an SET ? WHERE id = ?';
            const [result] = await db.query(sql, [project, id]);
            return result.affectedRows;
        } catch (error) {
            throw new Error(`Lỗi khi cập nhật dự án: ${error.message}`);
        }
    }

    // Xóa dự án
    static async delete(id) {
        try {
            const sql = 'DELETE FROM du_an WHERE id = ?';
            const [result] = await db.query(sql, [id]);
            return result.affectedRows;
        } catch (error) {
            throw new Error(`Lỗi khi xóa dự án: ${error.message}`);
        }
    }
}

// Sửa thành export ES6
export default Projects;