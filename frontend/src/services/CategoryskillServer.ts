import axios from 'axios';
import type { danh_muc_ky_nang } from '../types/model';

const API_URL = `${import.meta.env.VITE_API_URL}/api/categoryskills`;

class CategoryskillServer {
    async getAllCategoryskill(): Promise<danh_muc_ky_nang[]> {
        try {
            const response = await axios.get(API_URL);
            return (response.data as { data: danh_muc_ky_nang[] }).data;
        } catch (error) {
            console.error('Lỗi khi lấy toàn bộ danh mục kỹ năng:', error);
            return [];
        }
    }

    async getCategoryskillById(id: number): Promise<danh_muc_ky_nang> {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data as danh_muc_ky_nang;
        } catch (error) {
            console.error('Lỗi khi lấy danh mục kỹ năng có ID:', id, error);
            throw error;
        }
    }

    async addCategoryskill(Categoryskill: danh_muc_ky_nang): Promise<danh_muc_ky_nang> {
        try {
            const response = await axios.post(API_URL, Categoryskill, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            return response.data as danh_muc_ky_nang;
        } catch (error) {
            console.error('Lỗi khi thêm danh mục kỹ năng:', error);
            throw error;
        }
    }

    async updateCategoryskill(id: number, Categoryskill: danh_muc_ky_nang): Promise<danh_muc_ky_nang> {
        try {
            const response = await axios.put(`${API_URL}/${id}`, Categoryskill, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            return response.data as danh_muc_ky_nang;
        } catch (error) {
            console.error('Lỗi khi cập nhật danh mục kỹ năng có ID:', id, error);
            throw error;
        }
    }

    async deleteCategoryskill(id: number): Promise<void> {
        try {
            await axios.delete(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
        } catch (error) {
            console.error('Lỗi khi xóa danh mục kỹ năng có ID:', id, error);
            throw error;
        }
    }
}

export default CategoryskillServer;
