import express from "express";
import ProjectController from "../controllers/project.controller.js"; // Thêm .js
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";
import upload from "../utils/upload.js";
const router = express.Router();

// Sửa routes - bỏ '/projects' vì đã có prefix trong app.js
router.get("/", ProjectController.getAll);
router.get("/:id", ProjectController.getById);
router.post("/", authMiddleware, adminMiddleware, upload.single("hinh"), ProjectController.add);
router.put("/:id", authMiddleware, adminMiddleware, upload.single("hinh"), ProjectController.update);
router.delete("/:id", authMiddleware, adminMiddleware, ProjectController.delete);

export default router;
