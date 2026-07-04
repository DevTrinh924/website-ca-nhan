import logo from '../../assets/images/logo2.png';
import cv from '../../assets/cv/TRINH-MINH-KHANH.pdf';
import { Link } from 'react-router-dom';
import AccountApi from '../../services/ClientServer';
import { useEffect, useState } from 'react';

const Header = () => {
  const user = AccountApi.getCurrentUserFromStorage();
  const isAdmin = AccountApi.isAdmin();
  const [showAdminMenu, setShowAdminMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
  };

  useEffect(() => {
    import('../../assets/js/project.js');
  }, []);

  const handleLogout = () => {
    AccountApi.logout();
    window.location.reload();
  };

  return (
    <header>
      <div className="container">
        <nav>
          <a href="#Hero" className="logo">
            <img src={logo} alt="logo" />
          </a>

          <ul className={`nav-links ${showMobileMenu ? 'active' : ''}`}>
            <li><a href="#Hero" onClick={closeMobileMenu}>Trang Chủ</a></li>
            <li><a href="#about" onClick={closeMobileMenu}>Giới Thiệu</a></li>
            <li><a href="#Skills" onClick={closeMobileMenu}>Kỹ Năng</a></li>
            <li><a href="#Project" onClick={closeMobileMenu}>Dự Án</a></li>
            <li><a href="#contact" onClick={closeMobileMenu}>Liên Hệ</a></li>

            <div className="header-right">
              {user && (
                <ul className="admin-wrapper">
                  <li>
                    <button
                      className="user-icon"
                      onClick={() => setShowAdminMenu(!showAdminMenu)}
                      title="Tài khoản"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width={25} height={25} fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                        <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                        <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
                      </svg>
                    </button>
                  </li>
                  {showAdminMenu && (
                    <div className="logout-menu">
                      {isAdmin && (
                        <Link to="/admin" onClick={closeMobileMenu}>Trang Admin</Link>
                      )}
                      <div onClick={handleLogout}>Đăng xuất</div>
                    </div>
                  )}
                </ul>
              )}

              {!user && (
                <Link to="/login" className="user-icon" onClick={closeMobileMenu}>
                  <svg xmlns="http://www.w3.org/2000/svg" width={25} height={25} fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                    <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
                  </svg>
                </Link>
              )}
            </div>

            <button className="btn-cv" title="Tải CV" onClick={closeMobileMenu}>
              <a href={cv} download>
                Tải CV
                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" className="bi bi-download" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5" />
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z" />
                </svg>
              </a>
            </button>
          </ul>

          <button className="hamburger" title="Menu" onClick={toggleMobileMenu}>
            <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} fill="currentColor" className="bi bi-justify" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M2 12.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;