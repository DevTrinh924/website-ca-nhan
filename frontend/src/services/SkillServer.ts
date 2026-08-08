import axios from 'axios';
import type { ky_nang } from '../types/model';

const API_URL = `${import.meta.env.VITE_API_URL}/api/skills`;

class SkillServer {
    async getAllSkills(): Promise<ky_nang[]> {
        try {
            const response = await axios.get(API_URL);
            return (response.data as { data: ky_nang[] }).data;
        } catch (error) {
            console.error('Lỗi khi lấy toàn bộ kỹ năng:', error);
            return [];
        }
    }

    async getSkillById(id: number): Promise<ky_nang> {
        try {
            const response = await axios.get(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            return response.data as ky_nang;
        } catch (error) {
            console.error('Lỗi khi lấy kỹ năng có ID:', id, error);
            throw error;
        }
    }

    async addSkill(skill: ky_nang): Promise<ky_nang> {
        try {
            const response = await axios.post(API_URL, skill, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            return response.data as ky_nang;
        } catch (error) {
            console.error('Lỗi khi thêm kỹ năng:', error);
            throw error;
        }
    }

    async updateSkill(id: number, skill: ky_nang): Promise<ky_nang> {
        try {
            const response = await axios.put(`${API_URL}/${id}`, skill, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            return response.data as ky_nang;
        } catch (error) {
            console.error('Lỗi khi cập nhật kỹ năng có ID:', id, error);
            throw error;
        }
    }

    async deleteSkill(id: number): Promise<void> {
        try {
            await axios.delete(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
        } catch (error) {
            console.error('Lỗi khi xóa kỹ năng có ID:', id, error);
            throw error;
        }
    }
}

export default SkillServer;
