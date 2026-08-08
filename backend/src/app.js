import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from 'dotenv';

import projectRoutes from './routes/project.routes.js';
import skillRoutes from './routes/skill.routes.js';
import categoryskillRoutes from './routes/Categoryskill.routes.js';
import messageRoutes from './routes/message.routes.js';
import accountRoutes from './routes/acconunt.routes.js';
import upload from './utils/upload.js';

config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS — đọc danh sách domain từ biến môi trường ALLOWED_ORIGINS
const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
    : ['http://localhost:5173'];

app.use(cors({
    origin: (origin, callback) => {
        // Cho phép request không có origin (Postman, curl, mobile)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error(`CORS blocked: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Upload endpoint — dùng Cloudinary, req.file.path là URL đầy đủ
app.post('/api/upload', upload.single('hinh'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Không có file được upload' });
    }
    res.json({
        message: 'Upload thành công',
        filename: req.file.filename,
        path: req.file.path, // Cloudinary URL
    });
});

// Routes
app.use('/api/categoryskills', categoryskillRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/auth', accountRoutes);

// Error handler — PHẢI đặt cuối cùng sau tất cả routes
app.use((err, req, res, _next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Lỗi server', error: err.message });
});

export default app;
