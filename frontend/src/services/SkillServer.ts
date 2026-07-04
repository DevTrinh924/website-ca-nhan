import type { ky_nang } from '../../src/types/model';
import axios from 'axios';
const API_URL = 'http://localhost:3000/api/skills';


class SkillServer {
    // Lấy toàn bộ kỹ năng
    async getAllSkills(): Promise<ky_nang[]> {
        try {
            const response = await axios.get(`${API_URL}`);
            return (response.data as { data: ky_nang[] }).data;
        } catch (error) {
            console.error('Lỗi khi lấy toàn bộ kỹ năng:', error);
            return [];
        }
    }

    // Lấy kỹ năng theo ID
    async getSkillById(id: number): Promise<ky_nang> {
        try {
            const config = {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            };
            const response = await axios.get(`${API_URL}/${id}`, config);
            return response.data as ky_nang;
        } catch (error) {
            console.error('Lỗi khi lấy kỹ năng có ID:', id, error);
            throw error;
        }
    }

    // Thêm kỹ năng mới
    async addSkill(skill: ky_nang): Promise<ky_nang> {
        try {
            const token = localStorage.getItem('token')
            const config = {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            const response = await axios.post(API_URL, skill, config);
            return response.data as ky_nang;
        } catch (error) {
            console.error('Lỗi khi thêm kỹ năng:', error);
            throw error;
        }
    }

    // Cập nhật kỹ năng
    async updateSkill(id: number, skill: ky_nang): Promise<ky_nang> {
        try {
            const token = localStorage.getItem('token')
            const config = {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            const response = await axios.put(`${API_URL}/${id}`, skill, config);
            return response.data as ky_nang;
        } catch (error) {
            console.error('Lỗi khi cập nhật kỹ năng có ID:', id, error);
            throw error;
        }
    }

    // Xóa kỹ năng
    async deleteSkill(id: number): Promise<void> {
        try {
            const token = localStorage.getItem('token')
            const config = {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            await axios.delete(`${API_URL}/${id}`, config);
        } catch (error) {
            console.error('Lỗi khi xóa kỹ năng có ID:', id, error);
            throw error;
        }
    }
}

export default SkillServer;