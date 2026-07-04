import type { tin_nhan } from '../types/model';
const API_URL = 'http://localhost:3000/api/messages';
import axios from 'axios';

class ContactServer {
    // Lấy toàn bộ kỹ năng
     async getAllMessages(): Promise<tin_nhan[]> {
        try {
            const response = await axios.get(`${API_URL}`);
                return response.data as tin_nhan[];
        } catch (error) {
            console.error('Lỗi khi lấy toàn bộ tin nhắn:', error);
            return [];
        }
    }

    // Lấy kỹ năng theo ID
     async getMessageById(id: number): Promise<tin_nhan> {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data as  tin_nhan; // Sửa theo cấu trúc response từ controller
        } catch (error) {
            console.error('Lỗi khi lấy tin nhắn có ID:', id, error);
            throw error;
        }
    }

    // Thêm kỹ năng mới
      async addMessage(message: tin_nhan): Promise<tin_nhan> {
        try {
            const response = await axios.post(API_URL, message);
            return response.data as tin_nhan; // Sửa theo cấu trúc response
        } catch (error) {
            console.error('Lỗi khi thêm tin nhắn:', error);
            throw error;
        }
    }

    // Xóa kỹ năng
    async deleteMessage(id: number): Promise<void> {
        try {
            const config = {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            };
            await axios.delete(`${API_URL}/${id}`, config);
        } catch (error) {
            console.error('Lỗi khi xóa tin nhắn có ID:', id, error);
            throw error;
        }
    }
}
export default ContactServer;
