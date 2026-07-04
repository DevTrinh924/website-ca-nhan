import express from 'express';
import SkillController from '../controllers/skill.controller.js';
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get('/', SkillController.getAllSkills);
router.get('/:id', SkillController.getSkillById);
router.post('/', authMiddleware, adminMiddleware, SkillController.addSkill);
router.put('/:id',authMiddleware, adminMiddleware, SkillController.updateSkill);
router.delete('/:id', authMiddleware, adminMiddleware, SkillController.deleteSkill);

export default router;