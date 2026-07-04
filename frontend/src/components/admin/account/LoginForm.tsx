import { useEffect, useState } from "react";
import AccountApi from '../../../services/ClientServer';
import type { quan_tri_vien} from '../../../types/model';

const LoginRegisterForm = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    mat_khau: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [user, setUser] = useState<quan_tri_vien | undefined>(undefined);

  useEffect(() => {
    // Kiểm tra xem user đã đăng nhập chưa
    const currentUser = AccountApi.getCurrentUserFromStorage();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await AccountApi.login({
        email: formData.email,
        mat_khau: formData.mat_khau
      });
      
      if (response.success) {
        setMessage('Đăng nhập thành công!');
        setUser({
          id_user: response.user.id,
          email: response.user.email,
          vai_tro: response.user.vai_tro,
          mat_khau: '', // or response.user.mat_khau if available
        });
        
        // Đóng form sau 1 giây
        setTimeout(() => {
          const closeBtn = document.getElementById('close-login');
          if (closeBtn) closeBtn.click();
        }, 1000);
      } else {
        setMessage(response.message || 'Đăng nhập thất bại');
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (formData.mat_khau !== formData.confirmPassword) {
      setMessage('Mật khẩu xác nhận không khớp');
      setLoading(false);
      return;
    }

    try {
      const response = await AccountApi.register({
        email: formData.email,
        mat_khau: formData.mat_khau,
        vai_tro: 'user'
      });
      
      if (response.success) {
        setMessage('Đăng ký thành công! Vui lòng đăng nhập.');
        setIsRegister(false);
        setFormData({ email: '', mat_khau: '', confirmPassword: '' });
      } else {
        setMessage(response.message || 'Đăng ký thất bại');
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    AccountApi.logout();
    setUser(undefined);
    window.location.reload();
  };

  const closeForm = () => {
  //  đóng form LẠI chuyển ra trang chủ
    const form = document.getElementById('login-form');
    if (form) {
      form.style.display = 'none';
    }
    window.location.href = '/';
  };

  // Nếu đã đăng nhập, hiển thị thông tin user
  if (user) {
    return (
      <div className="login-form" id="login-form">
        <div className="login-container">
          <button 
            className="close-login" 
            id="close-login" 
            title="Thoát"
            onClick={closeForm}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={25}
              height={25}
              fill="currentColor"
              className="bi bi-x-lg"
              viewBox="0 0 16 16"
            >
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
            </svg>
          </button>

          <h2 className="text-center">Thông tin tài khoản</h2>

          <div style={{ color: 'white', marginBottom: '20px' }}>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Vai trò:</strong> {user.vai_tro}</p>
          </div>

          <button 
            onClick={handleLogout} 
            className="btn"
            style={{ backgroundColor: '#f43f5e' }}
          >
            Đăng xuất
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-form" id="login-form">
      <div className="login-container">
        <button
          className="close-login"
          id="close-login"
          title="Thoát"
          onClick={closeForm}

        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={25}
            height={25}
            fill="currentColor"
            className="bi bi-x-lg"
            viewBox="0 0 16 16"
          >
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
          </svg>
        </button>

        <h2 className="text-center">
          {isRegister ? "Đăng Ký" : "Đăng Nhập"}
        </h2>

        {message && (
          <div style={{ 
            padding: '10px', 
            marginBottom: '20px', 
            borderRadius: '5px',
            backgroundColor: message.includes('thành công') ? '#10b981' : '#f43f5e',
            color: 'white',
            textAlign: 'center'
          }}>
            {message}
          </div>
        )}

        {/* Form Đăng Nhập */}
        {!isRegister && (
          <form id="loginForm" onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="admin-email">Email</label>
              <input 
                type="email" 
                id="admin-email" 
                className="form-control" 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="admin-password">Mật Khẩu</label>
              <input
                type="password"
                id="admin-password"
                className="form-control"
                value={formData.mat_khau}
                onChange={(e) => setFormData(prev => ({...prev, mat_khau: e.target.value}))}
                required
              />
            </div>
            <button 
              type="submit" 
              className="btn" 
              disabled={loading}
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
            </button>
            <p className="switch-text">
              Chưa có tài khoản?{" "}
              <span 
                onClick={() => setIsRegister(true)}
                style={{ color: '#2563eb', cursor: 'pointer' }}
              >
                Đăng ký ngay
              </span>
            </p>
          </form>
        )}

        {/* Form Đăng Ký */}
        {isRegister && (
          <form id="registerForm" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="register-email">Email</label>
              <input
                type="email"
                id="register-email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-password">Mật Khẩu</label>
              <input
                type="password"
                id="register-password"
                className="form-control"
                value={formData.mat_khau}
                onChange={(e) => setFormData(prev => ({...prev, mat_khau: e.target.value}))}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="register-confirm-password">Xác Nhận Mật Khẩu</label>
              <input
                type="password"
                id="register-confirm-password"
                className="form-control"
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({...prev, confirmPassword: e.target.value}))}
                required
              />
            </div>
            <button 
              type="submit" 
              className="btn" 
              disabled={loading}
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              {loading ? 'Đang xử lý...' : 'Đăng Ký'}
            </button>
            <p className="switch-text">
              Đã có tài khoản?{" "}
              <span
                onClick={() => setIsRegister(false)}
                style={{ color: "#2563eb", cursor: "pointer" }}
              >
                Đăng nhập ngay
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginRegisterForm;