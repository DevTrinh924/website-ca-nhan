import Account from '../models/acconunt.js';
import jwt from 'jsonwebtoken';
import db from '../config/db.js';

class AccountController {
    // Đăng ký user mới
    static async register(req, res) {
        try {
            const { email, mat_khau, vai_tro = 'user' } = req.body;

            const existingUser = await Account.findByEmail(email);
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Email đã tồn tại',
                });
            }

            const newUser = await Account.create({ email, mat_khau, vai_tro });

            res.status(201).json({
                success: true,
                message: 'Đăng ký thành công',
                user: {
                    id: newUser.id_user,
                    email: newUser.email,
                    vai_tro: newUser.vai_tro,
                },
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Lỗi server: ' + error.message,
            });
        }
    }

    // Đăng nhập
    static async login(req, res) {
        try {
            const { email, mat_khau } = req.body;

            const user = await Account.findByEmail(email);
            if (!user) {
                return res.status(400).json({
                    success: false,
                    message: 'Email hoặc mật khẩu không đúng',
                });
            }

            const isPasswordValid = await Account.comparePassword(mat_khau, user.mat_khau);
            if (!isPasswordValid) {
                return res.status(400).json({
                    success: false,
                    message: 'Email hoặc mật khẩu không đúng',
                });
            }

            const token = jwt.sign(
                { id: user.id_user, email: user.email, vai_tro: user.vai_tro },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            res.json({
                success: true,
                message: 'Đăng nhập thành công',
                token,
                user: {
                    id: user.id_user,
                    email: user.email,
                    vai_tro: user.vai_tro,
                },
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Lỗi server: ' + error.message,
            });
        }
    }

    // Lấy thông tin user hiện tại
    static async getCurrentUser(req, res) {
        try {
            const user = await Account.findById(req.user.id);
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User không tồn tại',
                });
            }
            res.json({ success: true, user });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Lỗi server: ' + error.message,
            });
        }
    }

    // Lấy tất cả users — chỉ admin (dùng db.query thay db.execute vì PostgreSQL)
    static async getAllUsers(req, res) {
        try {
            const result = await db.query(
                'SELECT id_user, email, vai_tro FROM quan_tri_vien'
            );
            res.json({ success: true, users: result.rows });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Lỗi server: ' + error.message,
            });
        }
    }
}

export default AccountController;
