

import Skill from '../models/skill.js';

class SkillController {
    // Lấy tất cả kỹ năng
    static async getAllSkills(req, res) {
        try {
            const skills = await Skill.getAllSkills();
            res.status(200).json({ message: 'thành công', data: skills });
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
    // Lấy kỹ năng theo ID
    static async getSkillById(req, res) {
        try {
            const id = req.params.id;
            const skill = await Skill.getSkillById(id);
            if (!skill) {
                return res.status(404).json({ message: 'kỹ năng không tồn tại' });
            }
           res.status(200).json({ message: 'thanh cong', data: skill });
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
    // Thêm kỹ năng mới
    static async addSkill(req, res) {
        try {
            const skillData = req.body;
            const skillId = await Skill.addSkill(skillData);
              res.status(201).json({ message: 'thêm dự án thành công', data: { skillId, ...skillData } });
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
    // Cập nhật kỹ năng
    static async updateSkill(req, res) {
        try {
             const id = req.params.id;
             const  skillData = req.body;
            const updated = await Skill.updateSkill(id, skillData);
            if (!updated) {
                return res.status(404).json({ message: 'kỹ năng không tồn tại' });
            }
           return res.status(200).json({ id, ...skillData });
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
    // Xóa kỹ năng
    static async deleteSkill(req, res) {
        try {
            const id = req.params.id;
            const deleted = await Skill.deleteSkill(id);
            if (!deleted) {
                return res.status(404).json({ message: 'kỹ năng không tồn tại' });
            }
           return res.status(200).json({ message: 'xóa kỹ năng thành công' });
        } catch (error) {
            res.status(500).json({ message: 'lỗi server', error: error.message });
        }
    }
}
export default SkillController;


