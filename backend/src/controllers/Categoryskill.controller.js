import Categoryskill from "../models/Categoryskill.js";

class CategoryskillController {
  // Lấy tất cả danh mục kỹ năng
  static async getAllCategoryskill(req, res) {
    try {
      const categoryskills = await Categoryskill.getAllCategoryskill();
      res.status(200).json({ message: "thành công", data: categoryskills });
    } catch (error) {
      res.status(500).json({ message: "lỗi server", error: error.message });
    }
  }
  // Lấy danh mục kỹ năng theo ID
  static async getCategoryskillById(req, res) {
    try {
      const id_dm = req.params.id_dm;
      const categoryskill = await Categoryskill.getCategoryskillById(id_dm);
      if (!categoryskill) {
        return res
          .status(404)
          .json({ message: "danh mục kỹ năng không tồn tại" });
      }
      res.status(200).json({ message: "thanh cong", data: categoryskill });
    } catch (error) {
      res.status(500).json({ message: "lỗi server", error: error.message });
    }
  }
  // Thêm danh mục kỹ năng mới
  static async addCategoryskill(req, res) {
    try {
      const categoryskillData = req.body;
      const categoryskillId =
        await Categoryskill.addCategoryskill(categoryskillData);
      res
        .status(201)
        .json({
          message: "thêm danh mục kỹ năng thành công",
          data: { categoryskillId, ...categoryskillData },
        });
    } catch (error) {
      res.status(500).json({ message: "lỗi server", error: error.message });
    }
  }
  // Cập nhật kỹ năng updateCategoryskill
  static async updateCategoryskill(req, res) {
    try {
      const id = req.params.id;
      const categoryskillData = req.body;
      const updatedcategory = await Categoryskill.updateCategoryskill(
        id,
        categoryskillData,
      );
      if (!updatedcategory) {
        return res
          .status(404)
          .json({ message: "danh mục kỹ năng không tồn tại" });
      }
      return res.status(200).json({ id, ...categoryskillData });
    } catch (error) {
      res.status(500).json({ message: "lỗi server", error: error.message });
    }
  }

  // Xóa danh mục kỹ năng deleteCategoryskill

  static async deleteCategoryskill(req, res) {
    try {
      const id = req.params.id;
      const affectedRows = await Categoryskill.deleteCategoryskill(id);
      if (!affectedRows) {
        return res
          .status(404)
          .json({ message: "Danh mục kỹ năng không tồn tại" });
      }
      res.status(200).json({ message: "Xóa dự án thành công" });
    } catch (error) {
      res.status(500).json({ message: "Lỗi server", error: error.message });
    }
  }
}
export default CategoryskillController;
