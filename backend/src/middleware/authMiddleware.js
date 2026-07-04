import jwt from 'jsonwebtoken';
import { config } from 'dotenv';
config();

// Middleware để xác thực người dùng
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ 
      success: false,
      message: 'Không có token, truy cập bị từ chối' 
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ 
      success: false,
      message: 'Token không hợp lệ' 
    });
  }
};

// Middleware để kiểm tra quyền admin
const adminMiddleware = (req, res, next) => {
  if (req.user?.vai_tro !== 'admin') {
    return res.status(403).json({ 
      success: false,
      message: 'Truy cập bị từ chối, yêu cầu quyền admin' 
    });
  }
  next();
};

export { authMiddleware, adminMiddleware };