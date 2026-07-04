import type { danh_muc_ky_nang } from '../types/model';
import axios from 'axios';
const API_URL = 'http://localhost:3000/api/categoryskills';

class CategoryskillServer {
    // Lấy toàn bộ danh mục kỹ năng
    async getAllCategoryskill(): Promise<danh_muc_ky_nang[]> {
        try {
            const response = await axios.get(`${API_URL}`);
            return (response.data as { data: danh_muc_ky_nang[] }).data; // Sửa lại: response.data.data là mảng
        } catch (error) {
            console.error('Lỗi khi lấy toàn bộ danh mục kỹ năng:', error);
            return [];
        }
    }
    // Lấy kỹ năng theo ID
    async getCategoryskillById(id: number): Promise<danh_muc_ky_nang> {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data as danh_muc_ky_nang; // Sửa theo cấu trúc response từ controller
        } catch (error) {
            console.error('Lỗi khi lấy danh mục kỹ năng có ID:', id, error);
            throw error;
        }
    }

    // Thêm kỹ năng mới
    async addCategoryskill(Categoryskill: danh_muc_ky_nang): Promise<danh_muc_ky_nang> {
        try {
            const token = localStorage.getItem('token')
            const response = await axios.post(API_URL, Categoryskill, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return response.data as danh_muc_ky_nang; // Sửa theo cấu trúc response
        } catch (error) {
            console.error('Lỗi khi thêm danh mục kỹ năng:', error);
            throw error;
        }
    }

    // Cập nhật kỹ năng
    async updateCategoryskill(id: number, Categoryskill: danh_muc_ky_nang): Promise<danh_muc_ky_nang> {
        try {
            const token = localStorage.getItem('token')
            const response = await axios.put(`${API_URL}/${id}`, Categoryskill, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return response.data as danh_muc_ky_nang; // Sửa theo cấu trúc response
        } catch (error) {
            console.error('Lỗi khi cập nhật danh mục kỹ năng có ID:', id, error);
            throw error;
        }
    }

    // Xóa kỹ năng
    async deleteCategoryskill(id: number): Promise<void> {
        try {
            const token = localStorage.getItem('token')
            await axios.delete(`${API_URL}/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        } catch (error) {
            console.error('Lỗi khi xóa danh mục kỹ năng có ID:', id, error);
            throw error;
        }
    }
}

export default CategoryskillServer;
