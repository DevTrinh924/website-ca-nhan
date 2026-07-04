import db from '../config/db.js';
import bcrypt from 'bcryptjs';

class Account {
  // Tìm user bằng email
  static async findByEmail(email) {
    try {
      const [rows] = await db.execute(
        'SELECT * FROM quan_tri_vien WHERE email = ?',
        [email]
      );
      return rows[0];
    } catch (error) {
      throw new Error('Lỗi khi tìm user: ' + error.message);
    }
  }

  // Tạo user mới
  static async create(userData) {
    try {
      const { email, mat_khau, vai_tro = 'user' } = userData;
      const hashedPassword = await bcrypt.hash(mat_khau, 10);
      
      const [result] = await db.execute(
        'INSERT INTO quan_tri_vien (email, mat_khau, vai_tro) VALUES (?, ?, ?)',
        [email, hashedPassword, vai_tro]
      );
      
      return { id_user: result.insertId, email, vai_tro };
    } catch (error) {
      throw new Error('Lỗi khi tạo user: ' + error.message);
    }
  }

  // So sánh mật khẩu
  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Lấy user bằng ID
  static async findById(id) {
    try {
      const [rows] = await db.execute(
        'SELECT id_user, email, vai_tro FROM quan_tri_vien WHERE id_user = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw new Error('Lỗi khi tìm user: ' + error.message);
    }
  }
}

export default Account;