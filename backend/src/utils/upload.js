import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Upload {
  // Tạo thư mục uploads nếu chưa tồn tại
  constructor() {
    this.uploadDir = path.join(__dirname, "../uploads");
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  getUploadPath() {
    return this.uploadDir;
  }

  // Cấu hình multer để lưu file
  getUploadStorage() {
    return multer.diskStorage({
      destination: (req, file, cb) => {
        cb(null, this.getUploadPath());
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, "product-" + uniqueSuffix + path.extname(file.originalname));
      },
    });
  }
  // Cấu hình multer để lọc file
  getUploadFilter() {
    return (req, file, cb) => {
      const filetypes = /jpeg|jpg|png|gif/;
      const extname = filetypes.test(
        path.extname(file.originalname).toLowerCase()
      );
      const mimetype = filetypes.test(file.mimetype);
      if (extname && mimetype) {
        return cb(null, true);
      } else {
        cb("Error: Chỉ chấp nhận file ảnh!");
      }
    };
  }
  // Cấu hình multer
  getUploadMulter() {
    return multer({
      storage: this.getUploadStorage(),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
      fileFilter: this.getUploadFilter(),
    });
  }
}

export default new Upload().getUploadMulter();
