import '../../../assets/css/admin.css';
import AdminMessage from '../Message/Adminmessage';
import AdminSkill from '../Skill/Adminskill';
import AdminProjects from '../projects/AdminProjects';
import AdminCategoryskill from '../Skill/AdminCategoryskill';
import { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('projects');
  function closeAdminPanel() {
    const closeAdmin = document.getElementById('admin-panel');
    if (closeAdmin) {
      closeAdmin.style.display = 'none';
    }
    window.location.href = './';
  }

  return (
    <>
      <div className="admin-panel" id='admin-panel'>
        <div className="admin-container">
          <button className="close-admin" id="close-admin" title='thoát' onClick={closeAdminPanel} >
            <svg xmlns="http://www.w3.org/2000/svg" width={25} height={25} fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16">
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
            </svg>
          </button>
          <h2>Quản Lý Dự Án</h2>
          <div className="admin-tabs"  >
            <div className={`admin-tab ${activeTab === "projects" ? "active" : ""}`}
             id="projects" onClick={() => setActiveTab('projects')}>Dự Án</div>
            <div className={`admin-tab ${activeTab === "skills" ? "active" : ""}`}
             id="skills" onClick={() => setActiveTab('skills')}>Kỹ Năng</div>
            <div className={`admin-tab ${activeTab === "categories" ? "active" : ""}`}
             id="categories" onClick={() => setActiveTab('categories')}>Danh Mục Kỹ Năng</div>
            <div className={`admin-tab ${activeTab === "messages" ? "active" : ""}`}
             id="messages" onClick={() => setActiveTab('messages')}>Tin Nhắn</div>
          </div>
          {activeTab === "projects" && <AdminProjects />}

          {activeTab === "skills" && <AdminSkill />}

          {activeTab === "messages" && <AdminMessage />}
          {activeTab === "categories" && <AdminCategoryskill />}

        </div>
      </div>
    </>
  );
}

export default AdminDashboard;