/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import type { quan_tri_vien, ApiResponse, LoginResponse } from '../types/model';

const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;

class AccountApi {
  // Đăng nhập
  static async login(credentials: { email: string; mat_khau: string }): Promise<LoginResponse> {
    try {
      const response = await axios.post(`${API_URL}/login`, credentials);
      const data = response.data as LoginResponse;
      if (data.success && data.token && data.user) {
        this.setToken(data.token);
        this.setUser({
          id_user: data.user.id,
          email: data.user.email,
          vai_tro: data.user.vai_tro,
          mat_khau: '',
        });
      }
      return data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Đăng nhập thất bại');
    }
  }

  // Đăng ký
  static async register(userData: {
    email: string;
    mat_khau: string;
    vai_tro?: string;
  }): Promise<ApiResponse<quan_tri_vien>> {
    try {
      const response = await axios.post(`${API_URL}/register`, userData);
      return response.data as ApiResponse<quan_tri_vien>;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Đăng ký thất bại');
    }
  }

  // Lấy thông tin user hiện tại
  static async getCurrentUser(): Promise<ApiResponse<quan_tri_vien>> {
    try {
      const token = this.getToken();
      if (!token) throw new Error('Chưa đăng nhập');
      const response = await axios.get(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data as ApiResponse<quan_tri_vien>;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Không thể lấy thông tin user');
    }
  }

  static isAuthenticated(): boolean {
    return !!this.getToken();
  }

  static isAdmin(): boolean {
    const user = this.getCurrentUserFromStorage();
    return user?.vai_tro === 'admin';
  }

  static getToken(): string | null {
    return localStorage.getItem('token');
  }

  private static setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  private static setUser(user: quan_tri_vien): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  static getCurrentUserFromStorage(): quan_tri_vien | null {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  static logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

export default AccountApi;
