import axios from 'axios';
import type { du_an } from '../types/model';

const API_URL = `${import.meta.env.VITE_API_URL}/api/projects`;

class ProjectServer {
    async getAll(): Promise<du_an[]> {
        try {
            const response = await axios.get(API_URL);
            return (response.data as { data: du_an[] }).data;
        } catch (error) {
            console.error('Lỗi khi lấy dữ liệu:', error);
            return [];
        }
    }

    async getProjectById(id: number): Promise<du_an | null> {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data as du_an;
        } catch (error) {
            console.error('Lỗi khi lấy dữ liệu dự án có ID:', id, error);
            return null;
        }
    }

    async createProject(project: FormData): Promise<du_an> {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(API_URL, project, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data as du_an;
        } catch (error) {
            console.error('Lỗi khi thêm dự án:', error);
            throw error;
        }
    }

    async updateProject(id: number, project: FormData): Promise<du_an> {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(`${API_URL}/${id}`, project, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data as du_an;
        } catch (error) {
            console.error('Lỗi khi cập nhật dự án có ID:', id, error);
            throw error;
        }
    }

    async deleteProject(id: number): Promise<void> {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
        } catch (error) {
            console.error('Lỗi khi xóa dự án có ID:', id, error);
            throw error;
        }
    }
}

export default ProjectServer;
