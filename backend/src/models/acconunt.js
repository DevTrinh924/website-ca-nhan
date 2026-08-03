import db from '../config/db.js';
import bcrypt from 'bcryptjs';

class Account {
  // Tìm user bằng email
  static async findByEmail(email) {
    try {
      const result = await db.query(
        'SELECT * FROM quan_tri_vien WHERE email = $1',
        [email]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Lỗi khi tìm user: ' + error.message);
    }
  }

  // Tạo user mới
  static async create(userData) {
    try {
      const { email, mat_khau, vai_tro = 'user' } = userData;
      const hashedPassword = await bcrypt.hash(mat_khau, 10);

      const result = await db.query(
        'INSERT INTO quan_tri_vien (email, mat_khau, vai_tro) VALUES ($1, $2, $3) RETURNING id_user',
        [email, hashedPassword, vai_tro]
      );

      return { id_user: result.rows[0].id_user, email, vai_tro };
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
      const result = await db.query(
        'SELECT id_user, email, vai_tro FROM quan_tri_vien WHERE id_user = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Lỗi khi tìm user: ' + error.message);
    }
  }
}

export default Account;
