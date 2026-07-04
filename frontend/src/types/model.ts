export type du_an = {
    id: number;
    ten: string;
    hinh: string;
    mo_ta: string;
    cong_nghe: string;
    link_demo: string;
    link_ma_nguon: string;
}

export type ky_nang = {
    id: number;
    ten_kn: string;
    muc_do: number;
    id_dm: number;
    
}
export type danh_muc_ky_nang = {
    id_dm: number;
    ten_dm_kn: string;
}
export type tin_nhan = {
    id: number;
    ten: string;
    Email: string;
    Tin_Nhan: string;
 
}
export interface quan_tri_vien {
  id_user?: number;
  email: string;
  mat_khau?: string;
  vai_tro: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  user?: T;
  users?: T[];
  token?: string;
}

export interface LoginResponse extends ApiResponse<quan_tri_vien> {
  token: string;
  user: {
    id: number;
    email: string;
    vai_tro: string;
    mat_khau?: string;
  };
}