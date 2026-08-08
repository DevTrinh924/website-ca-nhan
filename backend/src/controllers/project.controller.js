import Projects from '../models/projects.js';

class ProjectController {
    // Lấy tất cả dự án
    static async getAll(req, res) {
        try {
            const projects = await Projects.getAll();
            res.status(200).json({ message: 'Thành công', data: projects });
        } catch (error) {
            res.status(500).json({ message: 'Lỗi server', error: error.message });
        }
    }

    // Lấy dự án theo ID
    static async getById(req, res) {
        try {
            const id = req.params.id;
            const project = await Projects.getById(id);
            if (!project) {
                return res.status(404).json({ message: 'Dự án không tồn tại' });
            }
            res.status(200).json({ message: 'Thành công', data: project });
        } catch (error) {
            res.status(500).json({ message: 'Lỗi server', error: error.message });
        }
    }

    // Thêm dự án mới
    static async add(req, res) {
        try {
            const project = {
                ten: req.body.ten,
                mo_ta: req.body.mo_ta,
                cong_nghe: req.body.cong_nghe,
                link_demo: req.body.link_demo,
                link_ma_nguon: req.body.link_ma_nguon,
                // req.file.path = Cloudinary URL khi dùng multer-storage-cloudinary
                hinh: req.file ? req.file.path : '',
            };

            const id = await Projects.add(project);
            res.status(201).json({ message: 'Thêm dự án thành công', data: { id, ...project } });
        } catch (error) {
            res.status(500).json({ message: 'Lỗi server', error: error.message });
        }
    }

    // Cập nhật dự án
    static async update(req, res) {
        try {
            const id = req.params.id;
            const projectData = {
                ten: req.body.ten,
                mo_ta: req.body.mo_ta,
                cong_nghe: req.body.cong_nghe,
                link_demo: req.body.link_demo,
                link_ma_nguon: req.body.link_ma_nguon,
            };

            // Nếu có file ảnh mới, dùng Cloudinary URL
            if (req.file) {
                projectData.hinh = req.file.path;
            }

            const affectedRows = await Projects.update(id, projectData);
            if (!affectedRows) {
                return res.status(404).json({ message: 'Dự án không tồn tại' });
            }
            res.status(200).json({ message: 'Cập nhật dự án thành công' });
        } catch (error) {
            res.status(500).json({ message: 'Lỗi server', error: error.message });
        }
    }

    // Xóa dự án
    static async delete(req, res) {
        try {
            const id = req.params.id;
            const affectedRows = await Projects.delete(id);
            if (!affectedRows) {
                return res.status(404).json({ message: 'Dự án không tồn tại' });
            }
            res.status(200).json({ message: 'Xóa dự án thành công' });
        } catch (error) {
            res.status(500).json({ message: 'Lỗi server', error: error.message });
        }
    }
}

export default ProjectController;
