import axios from 'axios';
const API_URL = 'http://localhost:3000/api/projects';
import type { du_an } from '../types/model';

class ProjectServer {
    // Lấy toàn bộ dự án
    async getAll(): Promise<du_an[]> {
        try {
            const response = await axios.get(API_URL);
             return (response.data as { data: du_an[] }).data;
        } catch (error) {
            console.error('Lỗi khi lấy dữ liệu:', error);
            return [];
        }
    }

    // Lấy dự án theo ID
    async getProjectById(id: number): Promise<du_an | null> {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data as du_an;
        } catch (error) {
            console.error('Lỗi khi lấy dữ liệu dự án có ID:', id, error);
            return null;
        }
    }

    // Thêm dự án mới
    async createProject(project: FormData): Promise<du_an> {
        try {
             const token = localStorage.getItem('token')
            const response = await axios.post(API_URL, project, {
                headers: {
                     Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data as du_an;
        } catch (error) {
            console.error('Lỗi khi thêm dự án:', error);
            throw error;
        }
    }

    // Cập nhật dự án
    async updateProject(id: number, project: FormData): Promise<du_an> {
        try {
            const token = localStorage.getItem('token')
            const response = await axios.put(`${API_URL}/${id}`, project, {
                headers: {
                     Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data as du_an;
        } catch (error) {
            console.error('Lỗi khi cập nhật dự án có ID:', id, error);
            throw error;
        }
    }

    // Xóa dự án
    async deleteProject(id: number): Promise<void> {
        try {
           const token = localStorage.getItem('token')
            await axios.delete(`${API_URL}/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        } catch (error) {
            console.error('Lỗi khi xóa dự án có ID:', id, error);
            throw error;
        }
    }
}

export default ProjectServer;