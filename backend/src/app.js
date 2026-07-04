
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import projectRoutes from './routes/project.routes.js';
import skillRoutes from './routes/skill.routes.js';
import categoryskillRoutes from './routes/Categoryskill.routes.js';
import messageRoutes from './routes/message.routes.js';
import accountRoutes from './routes/acconunt.routes.js'; // THÊM DÒNG NÀY
import upload from './utils/upload.js';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
import { config } from 'dotenv';
config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type","Authorization"],
    credentials: true,
}));
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Lỗi server', error: err.message });
});
// Phục vụ file tĩnh từ thư mục uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// Upload endpoint
app.post('/api/upload', upload.single('hinh'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'Không có file được upload' });
    }
    
    res.json({ 
      message: 'Upload thành công', 
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`
    });
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
// Thêm route cho danh mục kỹ năng
app.use('/api/categoryskills', categoryskillRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/auth', accountRoutes); // THÊM DÒNG NÀY

export default app;
