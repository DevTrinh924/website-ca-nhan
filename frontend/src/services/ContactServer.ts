import axios from 'axios';
import type { tin_nhan } from '../types/model';

const API_URL = `${import.meta.env.VITE_API_URL}/api/messages`;

class ContactServer {
    async getAllMessages(): Promise<tin_nhan[]> {
        try {
            const response = await axios.get(API_URL);
            return response.data as tin_nhan[];
        } catch (error) {
            console.error('Lỗi khi lấy toàn bộ tin nhắn:', error);
            return [];
        }
    }

    async getMessageById(id: number): Promise<tin_nhan> {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data as tin_nhan;
        } catch (error) {
            console.error('Lỗi khi lấy tin nhắn có ID:', id, error);
            throw error;
        }
    }

    async addMessage(message: tin_nhan): Promise<tin_nhan> {
        try {
            const response = await axios.post(API_URL, message);
            return response.data as tin_nhan;
        } catch (error) {
            console.error('Lỗi khi thêm tin nhắn:', error);
            throw error;
        }
    }

    async deleteMessage(id: number): Promise<void> {
        try {
            await axios.delete(`${API_URL}/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
        } catch (error) {
            console.error('Lỗi khi xóa tin nhắn có ID:', id, error);
            throw error;
        }
    }
}

export default ContactServer;
